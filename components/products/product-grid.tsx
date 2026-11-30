'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

import { StatusBadge } from '@/components/content/status-badge'
import { ProductLogo } from '@/components/products/product-logo'
import { ArrowUpRightIcon } from '@/components/ui/icons'
import {
  projectCategoryLabels,
  projectCategoryOrder,
} from '@/data/projects'
import type { Project, ProjectCategory } from '@/lib/types'

/**
 * The product archive as a card grid with category filters. Everything is
 * server-rendered; the filter only narrows what is already on the page.
 */
export function ProductGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectCategory | 'all'>('all')

  const categories = useMemo(() => {
    const present = new Set(projects.map((project) => project.category))
    return projectCategoryOrder.filter((category) => present.has(category))
  }, [projects])

  const counts = useMemo(() => {
    const map = new Map<ProjectCategory | 'all', number>()
    map.set('all', projects.length)
    for (const category of categories) {
      map.set(
        category,
        projects.filter((project) => project.category === category).length
      )
    }
    return map
  }, [projects, categories])

  const visible = useMemo(
    () =>
      active === 'all'
        ? projects
        : projects.filter((project) => project.category === active),
    [projects, active]
  )

  return (
    <div>
      {categories.length > 1 ? (
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter products by category"
        >
          <FilterButton
            label="All"
            count={counts.get('all') ?? 0}
            active={active === 'all'}
            onClick={() => setActive('all')}
          />
          {categories.map((category) => (
            <FilterButton
              key={category}
              label={projectCategoryLabels[category]}
              count={counts.get(category) ?? 0}
              active={active === category}
              onClick={() => setActive(category)}
            />
          ))}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {active === 'all'
          ? `Showing all ${projects.length} products`
          : `Showing ${visible.length} ${
              projectCategoryLabels[active as ProjectCategory]
            } products`}
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug}>
            <Card project={project} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Card({ project }: { project: Project }) {
  return (
    <Link
      href={`/products/${project.slug}`}
      className="card group flex h-full flex-col p-5 transition-colors duration-200 hover:border-ink-muted"
    >
      <div className="flex items-start justify-between gap-3">
        <ProductLogo project={project} size={44} />
        <StatusBadge status={project.status} />
      </div>

      <h3 className="mt-4 font-serif text-[1.375rem] leading-snug text-ink transition-colors duration-200 group-hover:text-link">
        {project.name}
      </h3>
      <p className="mt-2 line-clamp-3 text-[0.875rem] leading-relaxed text-ink-secondary">
        {project.summary}
      </p>

      {project.technologies.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((technology) => (
            <li key={technology} className="chip">
              {technology}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-rule pt-3.5 text-xs">
        <span className="text-ink-muted">
          {projectCategoryLabels[project.category]}
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-ink transition-colors duration-200 group-hover:text-link">
          Case study
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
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
