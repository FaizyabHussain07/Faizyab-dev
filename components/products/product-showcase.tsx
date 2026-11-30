import Link from 'next/link'
import { ExternalArrow } from '@/components/content/arrow'
import { ProductLogo } from '@/components/products/product-logo'
import { StatusBadge } from '@/components/content/status-badge'
import { ArrowUpRightIcon, ChevronDownIcon } from '@/components/ui/icons'
import { homeProducts } from '@/data/projects'
import type { Project } from '@/lib/types'

function ProductShowcaseRow({ project }: { project: Project }) {
  return (
    <li className="group flex gap-3.5 border-b border-rule py-4 first:pt-1 last:border-b-0 last:pb-1">
      <ProductLogo project={project} size={46} />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Link
            href={`/products/${project.slug}`}
            className="text-[0.9375rem] font-semibold text-ink transition-colors duration-200 group-hover:text-link"
          >
            {project.name}
          </Link>
          <StatusBadge status={project.status} />
        </div>

        <p className="mt-1 line-clamp-2 text-[0.8125rem] leading-relaxed text-ink-secondary">
          {project.summary}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}

          <span className="ml-auto flex items-center gap-3 pl-1">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-0.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:text-link"
              >
                Live
                <ExternalArrow />
              </a>
            ) : null}
            <Link
              href={`/products/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink transition-colors duration-200 hover:text-link"
            >
              Details
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </Link>
          </span>
        </div>
      </div>
    </li>
  )
}

export function ProductShowcase() {
  return (
    <section aria-labelledby="products-heading" className="card p-5 sm:p-7">
      <header className="flex items-start justify-between gap-4 border-b border-rule pb-4">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2
            id="products-heading"
            className="mt-1 font-serif text-[1.75rem] leading-tight text-ink"
          >
            Featured products
          </h2>
        </div>
        <Link
          href="/products"
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rule px-3 py-1 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-ink-muted hover:text-ink"
        >
          View all
          <ChevronDownIcon className="h-3.5 w-3.5 -rotate-90" />
        </Link>
      </header>

      <ol className="mt-1">
        {homeProducts.map((project) => (
          <ProductShowcaseRow key={project.slug} project={project} />
        ))}
      </ol>

      <p className="border-t border-rule pt-4 text-xs text-ink-muted">
        {homeProducts.length} products, each built and shipped end to end. The
        rest of the archive is on the{' '}
        <Link
          href="/products"
          className="font-medium text-ink-secondary underline decoration-rule underline-offset-4 transition-colors hover:text-link"
        >
          products page
        </Link>
        .
      </p>
    </section>
  )
}
