interface StatCardProps {
  title: string;
  value: string;
  description: string;
}

export default function StatCard({
  title,
  value,
  description,
}: StatCardProps) {

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">

      <p className="text-sm text-slate-600">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-3 text-slate-900">
        {value}
      </h3>

      <p className="text-xs text-slate-500 mt-2">
        {description}
      </p>

    </div>
  );
}