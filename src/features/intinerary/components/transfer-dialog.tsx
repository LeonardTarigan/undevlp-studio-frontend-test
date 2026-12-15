"use client";

import { PlusIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { Controller, type UseFieldArrayAppend } from "react-hook-form";
import { useDebounce } from "use-debounce";
import { Button } from "@/components/base/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/base/combobox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/base/dialog";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/base/field";
import { Input } from "@/components/base/input";
import { Separator } from "@/components/base/separator";
import { Spinner } from "@/components/base/spinner";
import { toast } from "@/components/base/toast";
import { findOption, isSameOption } from "@/lib/utils";
import type { Option } from "@/types/option.type";
import { timeUnitOptions } from "../constants/time-unit-options";
import { transportationTypeOptions } from "../constants/transportation-type-options";
import { vehicleFuelOptions } from "../constants/vehicle-fuel-options";
import { vehicleSizeOptions } from "../constants/vehicle-size-options";
import useQueryLocations from "../hooks/use-query-locations";
import useTransferForm from "../hooks/use-transfer-form";
import { isSameLocation } from "../lib/utils";
import type { ItineraryFormData } from "../schemas/itinerary.schema";

interface LocationItem {
  uuid: string;
  name: string;
}

interface TransferDialogProps {
  appendActivityAndTransfer: UseFieldArrayAppend<
    ItineraryFormData,
    `plans.${number}.activitiesAndTransfers`
  >;
}

export default function TransferDialog({
  appendActivityAndTransfer,
}: TransferDialogProps) {
  const [open, setOpen] = useState(false);
  const [startSearch, setStartSearch] = useState("");
  const [endSearch, setEndSearch] = useState("");

  const [debouncedStartSearch] = useDebounce(startSearch, 500);
  const [debouncedEndSearch] = useDebounce(endSearch, 500);

  const { data: startLocations, isLoading: isLoadingStart } =
    useQueryLocations(debouncedStartSearch);
  const { data: endLocations, isLoading: isLoadingEnd } =
    useQueryLocations(debouncedEndSearch);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      reset();
      setStartSearch("");
      setEndSearch("");
    }
  };

  const { transportationtypeValue, control, reset, onSubmit } = useTransferForm(
    {
      appendActivityAndTransfer,
      onSuccess: () => {
        toast.add({
          type: "success",
          title: "Transfer added",
          description: "Transfer has been added to your itinerary.",
        });
        handleOpenChange(false);
      },
    },
  );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button type="button" variant="secondary">
            <HugeiconsIcon icon={PlusIcon} />
            <span>Transfer</span>
          </Button>
        }
      />
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Transfer</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <FieldGroup>
            <div className="grid grid-cols-2 gap-5">
              <Controller
                name="start"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="transfer-start">
                      Start <span className="text-red-500">*</span>
                    </FieldLabel>
                    <FieldContent>
                      <Combobox
                        items={startLocations ?? []}
                        value={field.value ?? null}
                        onValueChange={(location: LocationItem | null) =>
                          field.onChange(
                            location
                              ? { uuid: location.uuid, name: location.name }
                              : undefined,
                          )
                        }
                        inputValue={startSearch}
                        onInputValueChange={setStartSearch}
                        filter={null}
                        itemToStringLabel={(location: LocationItem) =>
                          location.name
                        }
                        isItemEqualToValue={isSameLocation}
                      >
                        <ComboboxInput
                          id="transfer-start"
                          placeholder="Select Location"
                          aria-invalid={fieldState.invalid}
                          onBlur={field.onBlur}
                        />
                        <ComboboxContent>
                          {isLoadingStart ? (
                            <Spinner className="mx-auto my-5 size-6" />
                          ) : (
                            <>
                              <ComboboxEmpty className="py-5">
                                No match found
                              </ComboboxEmpty>
                              <ComboboxList>
                                {(item: LocationItem) => (
                                  <ComboboxItem key={item.uuid} value={item}>
                                    {item.name}
                                  </ComboboxItem>
                                )}
                              </ComboboxList>
                            </>
                          )}
                        </ComboboxContent>
                      </Combobox>
                    </FieldContent>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="end"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="transfer-end">
                      End <span className="text-red-500">*</span>
                    </FieldLabel>
                    <FieldContent>
                      <Combobox
                        items={endLocations ?? []}
                        value={field.value ?? null}
                        onValueChange={(location: LocationItem | null) =>
                          field.onChange(
                            location
                              ? { uuid: location.uuid, name: location.name }
                              : undefined,
                          )
                        }
                        inputValue={endSearch}
                        onInputValueChange={setEndSearch}
                        filter={null}
                        itemToStringLabel={(location: LocationItem) =>
                          location.name
                        }
                        isItemEqualToValue={isSameLocation}
                      >
                        <ComboboxInput
                          id="transfer-end"
                          placeholder="Select Location"
                          aria-invalid={fieldState.invalid}
                          onBlur={field.onBlur}
                        />
                        <ComboboxContent>
                          {isLoadingEnd ? (
                            <Spinner className="mx-auto my-5 size-6" />
                          ) : (
                            <>
                              <ComboboxEmpty className="py-5">
                                No match found
                              </ComboboxEmpty>
                              <ComboboxList>
                                {(item: LocationItem) => (
                                  <ComboboxItem key={item.uuid} value={item}>
                                    {item.name}
                                  </ComboboxItem>
                                )}
                              </ComboboxList>
                            </>
                          )}
                        </ComboboxContent>
                      </Combobox>
                    </FieldContent>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="transportationType"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="transfer-transportation-type">
                      Transportation Type{" "}
                      <span className="text-red-500">*</span>
                    </FieldLabel>
                    <FieldContent>
                      <Combobox
                        items={transportationTypeOptions}
                        value={findOption(
                          transportationTypeOptions,
                          field.value,
                        )}
                        onValueChange={(option) =>
                          field.onChange(option?.value ?? undefined)
                        }
                        isItemEqualToValue={isSameOption}
                      >
                        <ComboboxInput
                          id="transfer-transportation-type"
                          placeholder="Select Type"
                          aria-invalid={fieldState.invalid}
                          onBlur={field.onBlur}
                        />
                        <ComboboxContent>
                          <ComboboxEmpty>No results found.</ComboboxEmpty>
                          <ComboboxList>
                            {(item: Option) => (
                              <ComboboxItem key={item.value} value={item}>
                                {item.label}
                              </ComboboxItem>
                            )}
                          </ComboboxList>
                        </ComboboxContent>
                      </Combobox>
                    </FieldContent>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <Controller
                  name="duration"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="transfer-duration">
                        Duration
                      </FieldLabel>
                      <FieldContent>
                        <Input
                          {...field}
                          id="transfer-duration"
                          type="number"
                          min={1}
                          value={Number.isNaN(field.value) ? "" : field.value}
                          onChange={(e) =>
                            field.onChange(e.target.valueAsNumber)
                          }
                          aria-invalid={fieldState.invalid}
                        />
                      </FieldContent>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="unit"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="transfer-unit">Unit</FieldLabel>
                      <FieldContent>
                        <Combobox
                          items={timeUnitOptions}
                          value={findOption(timeUnitOptions, field.value)}
                          onValueChange={(option) =>
                            field.onChange(option?.value ?? undefined)
                          }
                          isItemEqualToValue={isSameOption}
                        >
                          <ComboboxInput
                            id="transfer-unit"
                            placeholder="Select Unit"
                            aria-invalid={fieldState.invalid}
                            onBlur={field.onBlur}
                          />
                          <ComboboxContent>
                            <ComboboxEmpty>No results found.</ComboboxEmpty>
                            <ComboboxList>
                              {(item: Option) => (
                                <ComboboxItem key={item.value} value={item}>
                                  {item.label}
                                </ComboboxItem>
                              )}
                            </ComboboxList>
                          </ComboboxContent>
                        </Combobox>
                      </FieldContent>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>
            </div>

            <Separator />

            {transportationtypeValue === "car" && (
              <div className="grid grid-cols-2 gap-5">
                <Controller
                  name="vehicleSize"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="transfer-vehicle-size">
                        Vehicle Size
                      </FieldLabel>
                      <FieldContent>
                        <Combobox
                          items={vehicleSizeOptions}
                          value={findOption(vehicleSizeOptions, field.value)}
                          onValueChange={(option) =>
                            field.onChange(option?.value ?? undefined)
                          }
                          isItemEqualToValue={isSameOption}
                        >
                          <ComboboxInput
                            id="transfer-vehicle-size"
                            placeholder="Select Size"
                            aria-invalid={fieldState.invalid}
                            onBlur={field.onBlur}
                          />
                          <ComboboxContent>
                            <ComboboxEmpty>No results found.</ComboboxEmpty>
                            <ComboboxList>
                              {(item: Option) => (
                                <ComboboxItem key={item.value} value={item}>
                                  {item.label}
                                </ComboboxItem>
                              )}
                            </ComboboxList>
                          </ComboboxContent>
                        </Combobox>
                      </FieldContent>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="fuelType"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="transfer-fuel-type">
                        Fuel Type
                      </FieldLabel>
                      <FieldContent>
                        <Combobox
                          items={vehicleFuelOptions}
                          value={findOption(vehicleFuelOptions, field.value)}
                          onValueChange={(option) =>
                            field.onChange(option?.value ?? undefined)
                          }
                          isItemEqualToValue={isSameOption}
                        >
                          <ComboboxInput
                            id="transfer-fuel-type"
                            placeholder="Select Size"
                            aria-invalid={fieldState.invalid}
                            onBlur={field.onBlur}
                          />
                          <ComboboxContent>
                            <ComboboxEmpty>No results found.</ComboboxEmpty>
                            <ComboboxList>
                              {(item: Option) => (
                                <ComboboxItem key={item.value} value={item}>
                                  {item.label}
                                </ComboboxItem>
                              )}
                            </ComboboxList>
                          </ComboboxContent>
                        </Combobox>
                      </FieldContent>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>
            )}
          </FieldGroup>

          <div className="flex justify-end">
            <Button type="button" onClick={onSubmit}>
              Add
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
