interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-800/50 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-6 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/0 transition-opacity duration-300 group-hover:from-emerald-500/5 group-hover:to-transparent" />
      {icon && (
        <div className="relative mb-4 text-emerald-400 transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      )}
      <h3 className="relative mb-2 text-lg font-semibold text-slate-100">
        {title}
      </h3>
      <p className="relative text-sm leading-relaxed text-slate-400">
        {description}
      </p>
    </div>
  );
}

