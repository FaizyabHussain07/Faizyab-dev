const covers: Record<string, string> = {
  'Build logs': 'cover-teal',
  'Engineering notes': 'cover-ink',
  Guides: 'cover-slate',
  Explainers: 'cover-gold',
}

/** The designed cover variant for an article category. */
export function articleCoverClass(category: string): string {
  return covers[category] ?? 'cover-ink'
}

export function ArticleCover({
  category,
  minutes,
}: {
  category: string
  minutes: number
}) {
  return (
    <div
      className={`cover ${articleCoverClass(category)} flex aspect-[16/9] flex-col justify-between p-4`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-white/65">
          faizyab.me / journal
        </span>
        <span className="rounded-full border border-white/20 px-2 py-0.5 text-[0.625rem] text-white/80">
          {minutes} min
        </span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <span className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-white/85">
          {category}
        </span>
        <span
          aria-hidden="true"
          className="font-serif text-[3.25rem] leading-[0.7] text-white/15"
        >
          {category.charAt(0)}
        </span>
      </div>
    </div>
  )
}
