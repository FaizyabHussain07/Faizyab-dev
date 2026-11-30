import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { BackArrow, ExternalArrow } from '@/components/content/arrow'
import { JsonLd } from '@/components/content/json-ld'
import { StatusBadge } from '@/components/content/status-badge'
import { ProductLogo } from '@/components/products/product-logo'
import { ArrowRightIcon } from '@/components/ui/icons'
import {
  projectCategoryLabels,
  publishedProjects,
} from '@/data/projects'
import { getArticleBySlug } from '@/lib/content'
import { formatMonth } from '@/lib/format'
import { buildMetadata } from '@/lib/metadata'
import { projectImageDetailsFor } from '@/lib/project-images'
import {
  breadcrumbSchema,
  softwareApplicationSchema,
  webPageSchema,
} from '@/lib/structured-data'
import type { Project } from '@/lib/types'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const project = publishedProjects.find((item) => item.slug === slug)

  if (!project) {
    return { title: 'Product not found' }
  }

  return buildMetadata({
    title: `${project.name} · Case study`,
    description: project.summary,
    path: `/products/${project.slug}`,
    type: 'website',
  })
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params
  const project = publishedProjects.find((item) => item.slug === slug)

  if (!project) notFound()

  const heroImage = projectImageDetailsFor(project.slug)

  const relatedArticles = (project.relatedArticles ?? [])
    .map((articleSlug) => getArticleBySlug(articleSlug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))

  const relatedProjects = publishedProjects
    .filter((item) => item.slug !== project.slug)
    .filter(
      (item) =>
        item.category === project.category ||
        item.technologies.some((technology) =>
          project.technologies.includes(technology)
        )
    )
    .slice(0, 3)

  const appSchema = softwareApplicationSchema(project)

  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: `/products/${project.slug}`,
          name: project.name,
          description: project.summary,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: project.name, path: `/products/${project.slug}` },
        ])}
      />
      {appSchema ? <JsonLd data={appSchema} /> : null}

      <article className="shell px-5 py-10 sm:px-8 sm:py-14">
        <Link
          href="/products"
          className="inline-flex items-center text-[0.8125rem] font-medium text-ink-secondary transition-colors hover:text-link"
        >
          <BackArrow />
          All products
        </Link>

        <header className="mt-7">
          <div className="flex flex-wrap items-center gap-3">
            <ProductLogo project={project} size={56} />
            <div>
              <p className="eyebrow">
                {projectCategoryLabels[project.category]}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <StatusBadge status={project.status} />
                {project.started ? (
                  <span className="text-xs text-ink-muted">
                    Started {formatMonth(project.started)}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <h1 className="mt-5 font-serif text-[2.25rem] leading-[1.05] tracking-[-0.015em] text-ink sm:text-[3rem]">
            {project.name}
          </h1>

          <p className="mt-4 max-w-3xl text-[1.125rem] leading-relaxed text-ink-secondary">
            {project.description}
          </p>

          {project.alternateNames?.length ? (
            <p className="mt-2 text-[0.8125rem] text-ink-muted">
              Also known as {project.alternateNames.join(', ')}
            </p>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-primary"
              >
                Visit live website
                <ExternalArrow />
              </a>
            ) : null}
            {project.repoUrl && !project.hideRepoLink ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-secondary"
              >
                Source code
                <ExternalArrow />
              </a>
            ) : null}
            {project.extraLinks?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="link text-[0.9375rem]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {!project.liveUrl && !project.repoUrl ? (
            <p className="mt-4 text-[0.9375rem] text-ink-muted">
              {project.unavailableNote ?? 'No public link yet.'}
            </p>
          ) : null}
        </header>

        {heroImage ? (
          <div className="mt-10 overflow-hidden rounded-2xl border border-rule bg-surface">
            <Image
              src={heroImage.src}
              alt={`${project.name} interface screenshot`}
              width={heroImage.width}
              height={heroImage.height}
              sizes="(max-width: 1024px) 100vw, 1200px"
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        ) : null}

        {project.statusNote ? (
          <p className="mt-8 max-w-3xl rounded-2xl border border-gold/40 bg-gold-soft/40 px-5 py-4 text-[0.9375rem] leading-relaxed text-ink-secondary">
            <span className="font-medium text-ink">Current status. </span>
            {project.statusNote}
          </p>
        ) : null}

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="space-y-8">
            {project.problem ? (
              <CaseSection index="01" title="The problem">
                <p>{project.problem}</p>
              </CaseSection>
            ) : null}

            {project.goals?.length ? (
              <CaseSection index="02" title="Why I built it">
                <BulletList items={project.goals} />
              </CaseSection>
            ) : null}

            <CaseSection index="03" title="What it does">
              <p className="mb-4">{project.contribution}</p>
              {project.implementation?.length ? (
                <BulletList items={project.implementation} />
              ) : null}
            </CaseSection>

            {project.challenges?.length ? (
              <CaseSection index="04" title="Hard parts and trade-offs">
                <BulletList items={project.challenges} />
              </CaseSection>
            ) : null}

            {project.results?.length ? (
              <CaseSection index="05" title="What is shipped">
                <BulletList items={project.results} />
              </CaseSection>
            ) : null}

            {project.lessons?.length ? (
              <CaseSection index="06" title="What I learned">
                <BulletList items={project.lessons} />
              </CaseSection>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="card p-5">
              <h2 className="eyebrow">Overview</h2>
              <dl className="mt-4 space-y-3 text-[0.8125rem]">
                <Row label="Category">
                  {projectCategoryLabels[project.category]}
                </Row>
                <Row label="Role">{project.role}</Row>
                {project.started ? (
                  <Row label="Started">{formatMonth(project.started)}</Row>
                ) : null}
                {project.updated ? (
                  <Row label="Updated">{formatMonth(project.updated)}</Row>
                ) : null}
              </dl>

              {project.technologies.length > 0 ? (
                <div className="mt-5 border-t border-rule pt-4">
                  <p className="eyebrow">Stack</p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <li key={technology} className="chip">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-5 border-t border-rule pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink transition-colors hover:text-link"
                >
                  Discuss this project
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {relatedArticles.length > 0 ? (
          <section className="mt-14 border-t border-rule pt-8">
            <h2 className="font-serif text-[1.5rem] text-ink">Related writing</h2>
            <ul className="mt-4 space-y-2.5">
              {relatedArticles.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="link text-[0.9375rem]"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {relatedProjects.length > 0 ? (
          <section className="mt-14 border-t border-rule pt-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-[1.5rem] text-ink">
                More products
              </h2>
              <Link
                href="/products"
                className="text-[0.8125rem] font-medium text-ink-secondary transition-colors hover:text-link"
              >
                View all
              </Link>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {relatedProjects.map((item) => (
                <li key={item.slug}>
                  <RelatedCard project={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </>
  )
}

function CaseSection({
  index,
  title,
  children,
}: {
  index: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="border-t border-rule pt-6">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-ink-muted">
          {index}
        </span>
        <h2 className="font-serif text-[1.375rem] leading-snug text-ink">
          {title}
        </h2>
      </div>
      <div className="mt-4 max-w-2xl space-y-4 text-[0.9375rem] leading-relaxed text-ink-secondary">
        {children}
      </div>
    </section>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-gold"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Row({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="text-right text-ink">{children}</dd>
    </div>
  )
}

function RelatedCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/products/${project.slug}`}
      className="card group flex h-full flex-col p-4 transition-colors duration-200 hover:border-ink-muted"
    >
      <ProductLogo project={project} size={36} />
      <p className="mt-3 font-serif text-[1.0625rem] leading-snug text-ink transition-colors group-hover:text-link">
        {project.name}
      </p>
      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
        {project.summary}
      </p>
    </Link>
  )
}
