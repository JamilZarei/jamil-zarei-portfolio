interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  heading: string;
  description?: string;
  action?: React.ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  heading,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 border-b border-white/10 pb-6 sm:mb-12 sm:pb-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-amber-400/90">
              {index}
            </span>
            <span className="h-px w-8 bg-cyan-400/50" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              {eyebrow}
            </span>
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-[1.2]">
            {heading}
          </h2>

          {description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base md:text-justify">
              {description}
            </p>
          )}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
