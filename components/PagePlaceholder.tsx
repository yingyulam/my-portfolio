/** Temporary page body used until each page is designed. */
export default function PagePlaceholder({
  kicker,
  title,
  intro,
  plannedSections,
}: {
  kicker: string
  title: string
  intro: string
  plannedSections: string[]
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <p className="font-label text-xs uppercase tracking-widest text-dusty">{kicker}</p>
      <h1 className="mt-3 text-5xl leading-tight md:text-6xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{intro}</p>

      <div className="mt-14 max-w-2xl rounded-2xl border border-dashed border-lavender bg-mist p-6">
        <p className="font-label text-xs uppercase tracking-widest text-plum">Placeholder · planned sections</p>
        <ul className="mt-4 space-y-2 text-sm text-ink-muted">
          {plannedSections.map((s) => (
            <li key={s} className="flex gap-3">
              <span aria-hidden className="text-dusty">—</span>
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
