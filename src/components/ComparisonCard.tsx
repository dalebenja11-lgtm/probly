interface ComparisonCardProps {
  title: string;
  items: string[];
  highlight?: boolean;
}

export function ComparisonCard({
  title,
  items,
  highlight = false,
}: ComparisonCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border p-8 transition-all duration-300 ${
        highlight
          ? "border-emerald-500/50 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30"
          : "border-slate-800/50 bg-gradient-to-br from-slate-900/80 to-slate-900/40 hover:border-slate-700"
      }`}
    >
      {highlight && (
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-transparent opacity-50" />
      )}
      <h3
        className={`relative mb-6 text-xl font-semibold ${
          highlight
            ? "bg-gradient-to-br from-emerald-400 to-emerald-300 bg-clip-text text-transparent"
            : "text-slate-100"
        }`}
      >
        {title}
      </h3>
      <ul className="relative space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <span
              className={`mt-1 shrink-0 text-lg transition-transform duration-300 ${
                highlight
                  ? "text-emerald-400 group-hover:scale-110"
                  : "text-slate-500"
              }`}
            >
              {highlight ? "✓" : "•"}
            </span>
            <span
              className={`text-sm md:text-base ${
                highlight ? "text-slate-200" : "text-slate-400"
              }`}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

