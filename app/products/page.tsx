import Link from 'next/link'

import { JsonLd } from '@/components/content/json-ld'
import { ProductGrid } from '@/components/products/product-grid'
import { orderedPublishedProjects } from '@/data/projects'
import { buildMetadata } from '@/lib/metadata'
import {
  breadcrumbSchema,
  itemListSchema,
  webPageSchema,
} from '@/lib/structured-data'

export const metadata = buildMetadata({
  title: 'Products & Projects',
  description:
    'Products, developer tools, web applications and experiments built by Faizyab Hussain, each with a case study and an honest status.',
  path: '/products',
})

export default function ProductsPage() {
  const liveCount = orderedPublishedProjects.filter((project) => project.liveUrl).length

  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: '/products',
          name: 'Products & Projects',
          description:
            'The complete product archive: SaaS products, developer tools, open-source libraries, web applications and experiments.',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ])}
      />
      <JsonLd
        data={itemListSchema({
          path: '/products',
          name: 'Products and projects',
          description:
            'Products, developer tools, web applications and experiments built by Faizyab Hussain.',
          items: orderedPublishedProjects.map((project) => ({
            name: project.name,
            description: project.summary,
            path: `/products/${project.slug}`,
          })),
        })}
      />

      <div className="shell px-5 py-12 sm:px-8 sm:py-16">
        <div className="max-w-3xl">
          <p className="eyebrow">Products &amp; projects</p>
          <h1 className="mt-3 font-serif text-[2.25rem] leading-[1.05] tracking-[-0.015em] text-ink sm:text-[3rem]">
            Things I have built and shipped.
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-secondary">
            Every product, tool and experiment worth documenting, with its real
            status. Some are live and maintained; some are still a concept. Each
            one has a case study with the problem, the decisions and what it
            actually does today.
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] text-ink-muted">
            <span>{orderedPublishedProjects.length} documented builds</span>
            <span aria-hidden="true" className="h-3 w-px bg-rule" />
            <span>{liveCount} with a public deployment</span>
            <span aria-hidden="true" className="h-3 w-px bg-rule" />
            <Link href="/services" className="link">
              What I can build for you
            </Link>
          </p>
        </div>

        <div className="mt-10">
          <ProductGrid projects={orderedPublishedProjects} />
        </div>
      </div>
    </>
  )
}
