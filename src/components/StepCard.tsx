interface StepCardProps {
  number: number;
  title: string;
  description: string;
}

export function StepCard({ number, title, description }: StepCardProps) {
  return (
    <div className="group flex gap-6 transition-all duration-300 hover:translate-x-2">
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-400/10 text-lg font-bold text-emerald-400 ring-1 ring-emerald-500/20 transition-all duration-300 group-hover:scale-110 group-hover:ring-emerald-400/40">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-emerald-400/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="relative">{number}</span>
      </div>
      <div className="flex-1">
        <h3 className="mb-2 text-lg font-semibold text-slate-100 transition-colors duration-300 group-hover:text-emerald-400">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-400">{description}</p>
      </div>
    </div>
  );
}

