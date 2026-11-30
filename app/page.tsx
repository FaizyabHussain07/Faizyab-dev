import Image from 'next/image'
import Link from 'next/link'

import { JsonLd } from '@/components/content/json-ld'
import { ProductShowcase } from '@/components/products/product-showcase'
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  XIcon,
} from '@/components/ui/icons'
import { profile } from '@/data/profile'
import { getPublishedArticles } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { buildMetadata } from '@/lib/metadata'
import { webPageSchema } from '@/lib/structured-data'

export const metadata = buildMetadata({
  title: 'Faizyab Hussain · AI-Focused Developer & Product Builder',
  description:
    'Faizyab Hussain is an AI-focused full-stack developer, independent product builder and solo SaaS founder in the making, based in Karachi, Pakistan.',
  path: '/',
  absoluteTitle: true,
})

const socials = [
  { label: 'GitHub', href: profile.links.github, icon: GitHubIcon },
  { label: 'LinkedIn', href: profile.links.linkedin, icon: LinkedInIcon },
  { label: 'X', href: profile.links.x, icon: XIcon },
  { label: 'Email', href: profile.links.email, icon: MailIcon },
]

export default function HomePage() {
  const [latest] = getPublishedArticles()

  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: '/',
          name: 'Faizyab Hussain · AI-Focused Developer & Product Builder',
          description:
            'Personal website and product archive of Faizyab Hussain, an AI-focused full-stack developer based in Karachi, Pakistan.',
        })}
      />

      <div className="shell px-5 py-10 sm:px-8 sm:py-14">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          {/* Identity */}
          <section aria-labelledby="intro-heading" className="lg:pt-1">
            <p className="eyebrow flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              />
              Portfolio · Karachi, Pakistan
            </p>

            <div className="mt-6 flex items-center gap-5">
              <div className="relative shrink-0">
                {profile.photo ? (
                  <Image
                    src={profile.photo}
                    alt={profile.photoAlt}
                    width={112}
                    height={112}
                    priority
                    sizes="112px"
                    className="h-24 w-24 rounded-2xl border border-rule object-cover sm:h-28 sm:w-28"
                  />
                ) : (
                  <span className="logo-tile h-24 w-24 rounded-2xl font-serif text-2xl text-paper sm:h-28 sm:w-28">
                    FH
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h1
                  id="intro-heading"
                  className="font-serif text-[2.25rem] leading-[1.02] tracking-[-0.01em] text-ink sm:text-[2.875rem]"
                >
                  Faizyab
                  <br />
                  Hussain
                </h1>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[1.0625rem] font-medium text-ink">
                {profile.role}
              </p>
              <p className="mt-1 text-[0.9375rem] text-ink-secondary">
                {profile.supportingRole}
              </p>
            </div>

            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-ink-secondary">
              I build products end to end: full-stack web applications,
              AI-powered tools and independent SaaS. Currently studying
              Artificial Intelligence, and shipping my own ideas in public.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-3.5 w-3.5 text-ink-muted" />
                Karachi, Pakistan
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-rule" />
              <span>BS Artificial Intelligence, DUET</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn btn-primary">
                Start a conversation
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/about" className="btn btn-secondary">
                About me
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
              <ul className="flex items-center gap-2" aria-label="Profiles">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={
                        href.startsWith('mailto:')
                          ? undefined
                          : 'noreferrer noopener'
                      }
                      aria-label={label}
                      title={label}
                      className="icon-btn"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-4 text-[0.8125rem]">
                <a
                  href={profile.resume ?? '/Resume_Faizyab_Hussain.pdf'}
                  download
                  className="link"
                >
                  Resume
                </a>
                <Link href="/blog" className="link">
                  Blog
                </Link>
              </div>
            </div>

            <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-muted">
              Build. Ship. Learn. Repeat.
            </p>
          </section>

          {/* Product showcase */}
          <div>
            <ProductShowcase />

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {latest ? (
                <Link
                  href={`/blog/${latest.slug}`}
                  className="card group flex flex-col justify-between p-4 transition-colors duration-200 hover:border-ink-muted"
                >
                  <p className="eyebrow">Latest writing</p>
                  <p className="mt-2 line-clamp-2 font-serif text-[1.0625rem] leading-snug text-ink transition-colors group-hover:text-link">
                    {latest.title}
                  </p>
                  <p className="mt-3 text-xs text-ink-muted">
                    {formatDate(latest.date)} · {latest.minutes} min read
                  </p>
                </Link>
              ) : null}

              <div className="card flex flex-col justify-between p-4">
                <p className="eyebrow">Open to</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-secondary">
                  Remote opportunities, internships and collaborative product
                  work.
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-ink transition-colors hover:text-link"
                >
                  Get in touch
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
