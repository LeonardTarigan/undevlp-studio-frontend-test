interface EmptySectionProps {
  title: string;
  description: string;
}

export default function EmptySection({
  title,
  description,
}: EmptySectionProps) {
  return (
    <div className="flex flex-col w-full justify-center items-center border-2 border-dashed border-olive-300 p-10 space-y-2 rounded-xl text-center text-olive-500">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-olive-500/80">{description}</p>
    </div>
  );
}
