import Link from 'next/link'

import { JsonLd } from '@/components/content/json-ld'
import { ArrowRightIcon, ChevronDownIcon } from '@/components/ui/icons'
import { serviceFaqs, services } from '@/data/services'
import { buildMetadata } from '@/lib/metadata'
import {
  breadcrumbSchema,
  faqSchema,
  serviceListSchema,
  webPageSchema,
} from '@/lib/structured-data'

export const metadata = buildMetadata({
  title: 'Services · What I can build for you',
  description:
    'Full-stack web development, SaaS product development, AI integration, APIs and backend systems, automation, and developer tools, built by Faizyab Hussain.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: '/services',
          name: 'Services',
          description:
            'What Faizyab Hussain can build: full-stack web applications, SaaS products, AI integrations, APIs, automation and developer tools.',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <JsonLd data={serviceListSchema()} />
      <JsonLd data={faqSchema(serviceFaqs)} />

      <div className="shell px-5 py-12 sm:px-8 sm:py-16">
        <header className="max-w-3xl">
          <p className="eyebrow">Services</p>
          <h1 className="mt-3 font-serif text-[2.25rem] leading-[1.05] tracking-[-0.015em] text-ink sm:text-[3rem]">
            What I can build for you.
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-secondary">
            I build complete products rather than isolated features: the
            interface, the API, the database, the access rules and the
            deployment. Every engagement ends with something deployed and
            usable, not a prototype that needs another pass.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              Start a project
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/products" className="btn btn-secondary">
              See the work
            </Link>
          </div>
        </header>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <section
              key={service.title}
              className="card flex flex-col p-5 sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-ink-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[0.6875rem] uppercase tracking-[0.1em] text-ink-muted">
                  Service
                </span>
              </div>

              <h2 className="mt-3 font-serif text-[1.375rem] leading-snug text-ink">
                {service.title}
              </h2>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-secondary">
                {service.summary}
              </p>

              <div className="mt-4 border-t border-rule pt-4">
                <p className="eyebrow">Deliverables</p>
                <ul className="mt-2.5 space-y-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[0.8125rem] leading-snug text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-gold"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {service.technologies.map((technology) => (
                  <li key={technology} className="chip">
                    {technology}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="mt-auto inline-flex items-center gap-1.5 border-t border-rule pt-4 text-[0.8125rem] font-medium text-ink transition-colors hover:text-link"
              >
                Inquire about this
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </section>
          ))}
        </div>

        <section className="mt-16 grid gap-8 border-t border-rule pt-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="mt-2 font-serif text-[1.75rem] leading-tight text-ink">
              A short, clear process
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Scope',
                detail:
                  'A short email thread or call to understand the problem, the constraints and what success looks like.',
              },
              {
                step: '02',
                title: 'Build',
                detail:
                  'A clear plan of what gets built and when it ships, then working software in increments you can see and use.',
              },
              {
                step: '03',
                title: 'Ship',
                detail:
                  'Deployment, documentation and a handover that leaves you able to run the thing without me.',
              },
            ].map((item) => (
              <li key={item.step} className="border-t-2 border-ink/80 pt-4">
                <span className="font-mono text-[0.6875rem] text-ink-muted">
                  {item.step}
                </span>
                <h3 className="mt-2 text-[1rem] font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 grid gap-8 border-t border-rule pt-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-2 font-serif text-[1.75rem] leading-tight text-ink">
              Common questions
            </h2>
          </div>
          <div className="divide-y divide-rule border-y border-rule">
            {serviceFaqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.9375rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDownIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-secondary">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-rule bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-[1.5rem] leading-tight text-ink">
              Have something in mind?
            </h2>
            <p className="mt-1.5 max-w-lg text-[0.9375rem] leading-relaxed text-ink-secondary">
              Tell me what you are trying to build, and I will tell you honestly
              whether I am the right person for it.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary shrink-0">
            Get in touch
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </>
  )
}
