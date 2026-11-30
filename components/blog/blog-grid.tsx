'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

import { ArticleCover } from '@/components/blog/article-cover'
import { ArrowRightIcon } from '@/components/ui/icons'
import { formatDate } from '@/lib/format'
import type { Article } from '@/lib/content'

/**
 * The blog index as a card grid. Every article is rendered on the server; the
 * filter only narrows what is already there.
 */
export function BlogGrid({ articles }: { articles: Article[] }) {
  const categories = useMemo(
    () => [...new Set(articles.map((article) => article.category))].sort(),
    [articles]
  )
  const [active, setActive] = useState<string>('all')

  if (articles.length === 0) return <BlogEmptyState />

  const visible =
    active === 'all'
      ? articles
      : articles.filter((article) => article.category === active)

  return (
    <div>
      {categories.length > 1 ? (
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter articles by category"
        >
          <FilterButton
            label="All"
            count={articles.length}
            active={active === 'all'}
            onClick={() => setActive('all')}
          />
          {categories.map((category) => (
            <FilterButton
              key={category}
              label={category}
              count={
                articles.filter((article) => article.category === category)
                  .length
              }
              active={active === category}
              onClick={() => setActive(category)}
            />
          ))}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {active === 'all'
          ? `Showing all ${articles.length} articles`
          : `Showing ${visible.length} ${active} articles`}
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/blog/${article.slug}`}
              className="card group flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-ink-muted"
            >
              <ArticleCover
                category={article.category}
                minutes={article.minutes}
              />
              <div className="flex flex-1 flex-col p-5">
                <time
                  dateTime={article.date}
                  className="text-[0.75rem] text-ink-muted"
                >
                  {formatDate(article.date)}
                </time>
                <h3 className="mt-1.5 font-serif text-[1.25rem] leading-snug text-ink transition-colors duration-200 group-hover:text-link">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[0.875rem] leading-relaxed text-ink-secondary">
                  {article.description}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-rule pt-3.5 text-xs">
                  <ul className="flex min-w-0 flex-wrap gap-1.5">
                    {article.tags.slice(0, 2).map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex shrink-0 items-center gap-1 font-medium text-ink transition-colors duration-200 group-hover:text-link">
                    Read
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FilterButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 text-[0.8125rem] transition-colors duration-200 ${
        active
          ? 'border-ink bg-ink text-paper'
          : 'border-rule text-ink-secondary hover:border-ink-muted hover:text-ink'
      }`}
    >
      {label}
      <span className={active ? 'text-paper/60' : 'text-ink-muted'}>
        {` ${count}`}
      </span>
    </button>
  )
}

export function BlogEmptyState() {
  return (
    <div className="border-t border-rule py-10">
      <p className="text-[1.0625rem] text-ink">Nothing published here yet.</p>
      <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-ink-secondary">
        This is where the technical notes, build logs and longer writing live.
        New posts go up as I finish something worth documenting. In the
        meantime, the{' '}
        <Link href="/products" className="link">
          product archive
        </Link>{' '}
        is the most complete picture of what I have been building.
      </p>
    </div>
  )
}
