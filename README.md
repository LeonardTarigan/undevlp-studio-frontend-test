# Day-by-Day Itinerary Module

A day-by-day travel itinerary builder built with Next.js (App Router), TypeScript, shadcn/ui, React Hook Form, and Zod.

**Live Demo:** [https://undevlp-studio-frontend-test.vercel.app](https://undevlp-studio-frontend-test.vercel.app)


## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19 with TypeScript
- **UI & Styling:** Tailwind CSS v4, shadcn/ui (`@base-ui/react`), Hugeicons
- **Forms & Validation:** React Hook Form, `@hookform/resolvers`, Zod v4
- **Data Fetching & State:** TanStack Query, `ky`, `use-debounce`
- **Tooling:** Biome (linting & formatting), Lefthook (Git hooks), pnpm


## Getting Started

### Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io/) (`12.x`)

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/LeonardTarigan/undevlp-studio-frontend-test.git
   cd undevlp-studio-frontend-test
   ```
2. **Install dependencies:**
   
   ```bash
   pnpm install
   ```
3. **Run the development server:**
   
   ```bash
   pnpm dev
   ```

Open http://localhost:3000 in your browser.


## Project Structure

Rather than grouping every hook, schema, and component into giant root-level folders by technical type, this project uses a **feature-based architecture**. The main goal is simple: separate truly shared building blocks from module-specific domain logic so each feature is self-contained and easy to maintain as the app grows.

```text
src/
├── app/                          # Pure routing layer (Next.js App Router entry points & metadata)
├── components/
│   ├── base/                     # Atomic UI primitives from shadcn/ui (Button, Dialog, Combobox, etc.)
│   ├── composed/                 # Multi-primitive components built from base (DeleteConfirmationDialog)
│   └── providers/                # App-wide context providers (TanStack QueryClientProvider)
├── features/
│   └── intinerary/               # Self-contained itinerary feature module
│       ├── api/                  # Ky HTTP requests for locations, activities, hotels, and rooms
│       ├── components/           # Feature UI: DayItem, item cards, empty states, and add/edit dialogs
│       ├── constants/            # Static option lists (meals, transport types, bed types, etc.)
│       ├── hooks/                # Form controllers (useItineraryForm, useTransferForm) & query hooks
│       ├── lib/                  # Feature-scoped helper functions
│       ├── schemas/              # Zod validation schemas for the itinerary and transfer sub-form
│       ├── types/                # TypeScript interfaces for API entities
│       └── views/                # Top-level ItineraryPage view rendered by the route
├── lib/                          # Shared HTTP client setup & formatting utilities
└── types/                        # Shared API response wrappers & generic option types
```

### Keeping `src/app/` Purely for Routing

Because Next.js App Router uses file-based routing, `src/app/` is kept thin and focused strictly on route entry points, layouts, and page metadata. All interactive client logic is delegated to `features/intinerary/views/itinerary-page.tsx`, keeping framework routing concerns separate from feature code.

### Separating Atoms from Composed Components (`base` vs. `composed`)

Instead of using shadcn's default `components/ui` folder, shared components are split by responsibility:

- `components/base` holds atomic primitives (like `Button`, `Dialog`, and `Field`).
- `components/composed` holds reusable patterns assembled from those atoms, such as `DeleteConfirmationDialog`.

### Isolating Domain Code Inside `features/intinerary`

Everything specific to building an itinerary (its Zod schemas, API queries, option constants, and modal dialogs) lives together inside one module.

Inside `components/`:

- `DayItem` coordinates each day's section, delegating display to `ActivityItemCard`, `TransferItemCard`, and `RoomItemCard`.
- `ActivityDialog`, `TransferDialog`, and `AccommodationDialog` handle item creation flows.


## State & Form Handling

### Solving the Nested Dynamic Form Problem
At its core, the itinerary builder is a deeply nested dynamic form. A user can create any number of days, and inside each day, they can add multiple rooms alongside a mixed list of activities and transfers. Managing all of this with separate `useState` hooks would quickly make validation and state synchronization fragile.

To keep everything predictable, `useItineraryForm` acts as a single root form powered by React Hook Form and Zod (`itinerarySchema`):
- **Top-Level Days (`plans`):** We use React Hook Form's `useFieldArray` to manage the `plans` array. Adding a day appends a fresh day object with default meal flags and empty lists, automatically expanding the newest day card while keeping earlier ones tidy.
- **Nested Item Lists:** Inside each `DayItem`, two child `useFieldArray` hooks bind directly to `plans.${index}.activitiesAndTransfers` and `plans.${index}.rooms`.
- **One Unified Timeline:** Rather than separating activities and transfers into two different arrays and trying to merge them later, both live inside `activitiesAndTransfers` as a discriminated union (`type: "activity"` or `type: "transfer"`). That way, items naturally stay in the exact order the user added them.

### Keeping Dialogs Isolated and Reactive
When a user opens the **Add Transfer** modal, they are working on a draft item that shouldn't affect the main itinerary until they confirm it. That is why `TransferDialog` runs its own isolated `useForm` instance (`useTransferForm` with `transferSchema`). Validation errors stay contained inside the dialog, and if the user closes the modal early, the parent form remains untouched.

Inside that dialog, certain fields only make sense for specific vehicles. For example, asking for vehicle size or fuel type is relevant for a car, not an airplane. To handle this cleanly, `useTransferForm` uses `useWatch` to subscribe specifically to the `transportationType` field. Instead of re-rendering the entire component tree, `useWatch` listens to that single value and conditionally reveals the `vehicleSize` and `fuelType` inputs only when `"car"` is selected. Once the user submits valid data, the dialog hands the clean object to `appendActivityAndTransfer` and resets itself.

### Form Submission
When the user clicks **Save** at the bottom of the page, React Hook Form runs `handleSubmit` against `itinerarySchema` to verify the entire nested tree. Once validated, it logs the structured `ItineraryFormData` payload to the console and displays a confirmation toast.


## Assumptions, UX Additions & Known Limitations

Because the Figma design and specification leave room for interpretation around validation rules, API defaults, and edge cases, a few practical decisions were made during implementation.

### Form & API Assumptions
- **Day Title is Required:** Each day in the itinerary must have a title before the form can be submitted.
- **Meals are Optional:** Users are not forced to pick at least one meal (breakfast, lunch, or dinner) for a day to be valid.
- **Empty Lists are Allowed:** A day can still be saved even if no activities, transfers, or accommodation rooms have been added to it yet.
- **API Combobox Defaults & Limits:** For every async combobox backed by an API (locations, activities, hotels, and rooms), results are capped at `limit=5` to keep the dropdown list compact, and the initial options load automatically using an empty search keyword (`q=""`) before the user starts typing.

### Extra UX Handling Beyond the Design
To make the interface feel complete and prevent accidental data loss, several interaction states not explicitly shown in Figma were added:
- **Delete Confirmations:** Removing a day, activity, transfer, or room triggers a `DeleteConfirmationDialog` so users do not accidentally wipe out their work with a single click.
- **Loading Indicators:** Async combobox searches display a spinner while fetching locations, activities, hotels, or rooms from the API.
- **Empty Section States:** Dedicated `EmptySection` placeholders guide the user when no days, activities/transfers, or rooms exist yet.
- **Empty Search Results:** Search dropdowns explicitly inform the user when a query returns no matching records.

### Known Limitations & Future Improvements
To deliver a stable build within the assignment deadline, a few features and UX refinements were intentionally scoped out and left as next steps:
- **Collapsed Day Card Error Indicator:** Currently, validation errors (such as a missing day title) only appear inside the expanded day card, meaning a user has to open a minimized card to see why submission failed. A planned improvement is to highlight the collapsed day card border in red whenever any field inside that day has a validation error.
- **Airplane Conditional Fields:** While car-specific fields (`vehicleSize` and `fuelType`) are implemented, additional fields for airplane transfers (such as cabin class) were omitted due to time constraints.
- **Editing Existing Transfers:** Users can add and delete transfers, but an in-place edit flow for existing transfer cards was deferred to meet the deadline.
- **Deleting Intermediate Days:** Removing a day from the middle of a multi-day list (for example, deleting Day 2 out of 3 days) needs cleaner day re-numbering handling.

## AI Usage

In accordance with the assignment guidelines, AI was used strictly through a chat-based LLM assistant (not an autonomous coding agent) to assist with specific parts of the workflow:

- **Initial Architecture Discussion:** Talking through the trade-offs of feature-based folder organization and separating `base` vs. `composed` UI components before writing code.
- **Repetitive UI Scaffolding:** Generating boilerplate for repetitive controlled inputs and async `Combobox` setups across the dialogs (a future refactor is needed to extract these repeated controlled or combobox patterns into reusable `composed` components for cleaner reuse).
- **Component Cleanup & Refactoring:** Reviewing existing components to extract form state and handlers into dedicated custom hooks (`useItineraryForm` and `useTransferForm`).
- **Project Documentation:** Drafting and structuring this `README.md` from developer notes under direct review.
