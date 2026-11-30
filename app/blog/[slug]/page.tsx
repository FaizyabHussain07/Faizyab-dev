import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { compileMDX } from 'next-mdx-remote/rsc'

import { ArticleCover } from '@/components/blog/article-cover'
import { ShareLinks } from '@/components/blog/share-links'
import { BackArrow } from '@/components/content/arrow'
import { JsonLd } from '@/components/content/json-ld'
import { createMdxComponents } from '@/components/content/prose'
import { ChevronDownIcon, GitHubIcon, XIcon } from '@/components/ui/icons'
import { profile } from '@/data/profile'
import {
  extractHeadings,
  getArticleBySlug,
  getPublishedArticleSlugs,
  getRelatedArticles,
} from '@/lib/content'
import { formatDate } from '@/lib/format'
import { buildMetadata } from '@/lib/metadata'
import { absoluteUrl } from '@/lib/site'
import {
  articleSchema,
  breadcrumbSchema,
  webPageSchema,
} from '@/lib/structured-data'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getPublishedArticleSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    return { title: 'Article not found' }
  }

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${article.slug}`,
    type: 'article',
    publishedTime: article.date,
    modifiedTime: article.updatedAt ?? article.date,
    tags: article.tags,
  })
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) notFound()

  const path = `/blog/${article.slug}`
  const headings = extractHeadings(article.body)
  const showToc = headings.length >= 3
  const related = getRelatedArticles(article, 2)

  const { content } = await compileMDX({
    source: article.body,
    components: createMdxComponents(),
    options: {
      parseFrontmatter: false,
    },
  })

  return (
    <>
      <JsonLd
        data={webPageSchema({
          path,
          name: article.title,
          description: article.description,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: article.title, path },
        ])}
      />
      <JsonLd
        data={articleSchema({
          title: article.title,
          description: article.description,
          path,
          date: article.date,
          updatedAt: article.updatedAt,
          keywords: article.tags,
        })}
      />

      <article className="shell px-5 py-10 sm:px-8 sm:py-14">
        <Link
          href="/blog"
          className="inline-flex items-center text-[0.8125rem] font-medium text-ink-secondary transition-colors hover:text-link"
        >
          <BackArrow />
          All writing
        </Link>

        <header className="mt-7 max-w-3xl">
          <p className="eyebrow">{article.category}</p>
          <h1 className="mt-3 font-serif text-[2.125rem] leading-[1.08] tracking-[-0.015em] text-ink sm:text-[2.75rem]">
            {article.title}
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-secondary">
            {article.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-rule py-4">
            <div className="flex items-center gap-2.5">
              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={profile.photoAlt}
                  width={36}
                  height={36}
                  sizes="36px"
                  className="h-9 w-9 rounded-full border border-rule object-cover"
                />
              ) : null}
              <div className="text-[0.8125rem] leading-tight">
                <p className="font-medium text-ink">{profile.name}</p>
                <p className="text-ink-muted">
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                  {' · '}
                  {article.minutes} min read
                </p>
              </div>
            </div>

            <ShareLinks url={absoluteUrl(path)} title={article.title} />
          </div>
        </header>

        {showToc ? (
          <details className="mt-8 rounded-xl border border-rule bg-card p-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[0.8125rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
              On this page
              <ChevronDownIcon className="h-4 w-4 text-ink-muted" />
            </summary>
            <ol className="mt-3 space-y-1.5 text-[0.875rem]">
              {headings.map((heading) => (
                <li
                  key={heading.id}
                  className={heading.depth === 3 ? 'pl-4' : undefined}
                >
                  <a
                    href={`#${heading.id}`}
                    className="link-subtle hover:text-ink"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        ) : null}

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-14">
          <div className="min-w-0">
            <div className="prose max-w-[42rem]">{content}</div>

            {article.tags.length > 0 ? (
              <div className="mt-12 flex max-w-[42rem] flex-wrap items-center gap-2 border-t border-rule pt-6">
                <span className="eyebrow mr-1">Tagged</span>
                {article.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          {showToc ? (
            <aside className="hidden lg:block">
              <nav
                aria-labelledby="toc-heading"
                className="sticky top-24 border-l border-rule pl-5"
              >
                <h2 id="toc-heading" className="eyebrow">
                  On this page
                </h2>
                <ol className="mt-3 space-y-2 text-[0.8125rem]">
                  {headings.map((heading) => (
                    <li
                      key={heading.id}
                      className={heading.depth === 3 ? 'pl-3' : undefined}
                    >
                      <a
                        href={`#${heading.id}`}
                        className="link-subtle leading-snug hover:text-ink"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 border-t border-rule pt-4">
                  <ShareLinks url={absoluteUrl(path)} title={article.title} />
                </div>
              </nav>
            </aside>
          ) : null}
        </div>

        {/* Author */}
        <section className="mt-14 max-w-[42rem] rounded-2xl border border-rule bg-card p-5 sm:p-6">
          <div className="flex items-start gap-4">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt={profile.photoAlt}
                width={56}
                height={56}
                sizes="56px"
                className="h-14 w-14 shrink-0 rounded-xl border border-rule object-cover"
              />
            ) : null}
            <div>
              <p className="eyebrow">Written by</p>
              <p className="mt-1 font-serif text-[1.25rem] text-ink">
                {profile.name}
              </p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-secondary">
                {profile.role} and independent product builder in Karachi.
                Writing this down is how the lessons survive.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="icon-btn h-8 w-8"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.links.x}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="X"
                  className="icon-btn h-8 w-8"
                >
                  <XIcon className="h-4 w-4" />
                </a>
                <Link href="/about" className="link ml-1 text-[0.8125rem]">
                  About me
                </Link>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="mt-14 border-t border-rule pt-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-[1.5rem] text-ink">
                Related reading
              </h2>
              <Link
                href="/blog"
                className="text-[0.8125rem] font-medium text-ink-secondary transition-colors hover:text-link"
              >
                All writing
              </Link>
            </div>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="card group flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-ink-muted"
                  >
                    <ArticleCover
                      category={item.category}
                      minutes={item.minutes}
                    />
                    <div className="p-4">
                      <p className="text-[0.75rem] text-ink-muted">
                        {formatDate(item.date)}
                      </p>
                      <p className="mt-1 font-serif text-[1.125rem] leading-snug text-ink transition-colors group-hover:text-link">
                        {item.title}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </>
  )
}
