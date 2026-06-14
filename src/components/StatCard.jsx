function StatCard({ title, value, description, variant }) {
  const borderColors = {
    blue: "before:bg-primary",
    green: "before:bg-success",
    orange: "before:bg-warning",
  };
  const beforeColor = borderColors[variant] || "before:bg-slate-500";

  return (
    <div
      className={`relative overflow-hidden bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all duration-250 hover:-translate-y-1 hover:shadow-lg before:content-[''] before:absolute before:top-0 before:left-0 before:w-1 before:h-full ${beforeColor}`}
    >
      <p className="m-0 text-slate-500 font-semibold text-xs uppercase tracking-wider">
        {title}
      </p>
      <h3 className="m-0 mt-3 mb-1.5 text-4xl font-extrabold text-slate-900 leading-none">
        {value}
      </h3>
      <span className="block text-slate-500 text-sm">{description}</span>
    </div>
  );
}

export default StatCard;