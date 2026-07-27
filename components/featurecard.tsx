interface Props {
  title: string;
  description: string;
}

export default function FeatureCard({
  title,
  description,
}: Props) {
  return (
    <div className="rounded-xl border p-6 shadow-sm hover:shadow-lg transition">

      <h3 className="text-xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-gray-500">
        {description}
      </p>

    </div>
  );
}