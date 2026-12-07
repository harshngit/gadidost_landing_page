export function FeatureCard({ icon: Icon, index, title, text }) {
  return (
    <article className="group h-full rounded-2xl border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift sm:p-7">
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-xl bg-pale text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        {index && (
          <span className="text-sm font-bold tabular-nums text-slate-300 transition-colors group-hover:text-brand/50">
            {index}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
    </article>
  )
}
