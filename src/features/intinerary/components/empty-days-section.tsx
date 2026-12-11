export default function EmptyDaysSection() {
  return (
    <div className="flex flex-col justify-center items-center border-2 border-dashed border-olive-300 p-10 space-y-2 rounded-xl text-center text-olive-500">
      <h4 className="font-semibold">No days added yet</h4>
      <p className="text-olive-500/80">
        Start building your itinerary by adding the first day. You can fill in
        its title, meals, activities, and transfers afterward.
      </p>
    </div>
  );
}
