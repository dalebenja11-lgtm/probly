interface MetricProps {
  value: string;
  label: string;
}

export function Metric({ value, label }: MetricProps) {
  return (
    <div className="flex flex-col items-center text-center transition-transform hover:scale-105">
      <div className="bg-gradient-to-br from-emerald-400 to-emerald-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
        {value}
      </div>
      <div className="mt-2 text-sm font-medium text-slate-400 md:text-base">
        {label}
      </div>
    </div>
  );
}

