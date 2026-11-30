import Link from 'next/link'

import { BlogGrid } from '@/components/blog/blog-grid'
import { JsonLd } from '@/components/content/json-ld'
import { getPublishedArticles } from '@/lib/content'
import { buildMetadata } from '@/lib/metadata'
import {
  breadcrumbSchema,
  itemListSchema,
  webPageSchema,
} from '@/lib/structured-data'

export const metadata = buildMetadata({
  title: 'Technical Notes & Build Logs',
  description:
    'Technical notes, build logs and longer writing from Faizyab Hussain about full-stack development, AI integration, security and shipping products.',
  path: '/blog',
})

export default function BlogPage() {
  const articles = getPublishedArticles()

  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: '/blog',
          name: 'Blog · Technical Notes & Build Logs',
          description:
            'Technical notes, build logs and longer writing about software, AI and building products.',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />
      <JsonLd
        data={itemListSchema({
          path: '/blog',
          name: 'Technical notes and build logs',
          description:
            'Published writing about full-stack development, AI integration, security and shipping products.',
          items: articles.map((article) => ({
            name: article.title,
            description: article.description,
            path: `/blog/${article.slug}`,
          })),
        })}
      />

      <div className="shell px-5 py-12 sm:px-8 sm:py-16">
        <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Journal</p>
            <h1 className="mt-3 font-serif text-[2.25rem] leading-[1.05] tracking-[-0.015em] text-ink sm:text-[3rem]">
              Notes from building.
            </h1>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-secondary">
              What I tried, what broke, and what I would do differently.
              Practical write-ups on full-stack development, AI integration,
              security and shipping products, written down so the lessons
              survive.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4 text-[0.8125rem] text-ink-muted">
            <span>{articles.length} articles</span>
            <span aria-hidden="true" className="h-3 w-px bg-rule" />
            <Link href="/rss.xml" className="link">
              RSS
            </Link>
          </div>
        </header>

        <div className="mt-10">
          <BlogGrid articles={articles} />
        </div>
      </div>
    </>
  )
}
