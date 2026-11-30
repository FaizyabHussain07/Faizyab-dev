import Link from 'next/link'

import { ContactForm } from '@/components/content/contact-form'
import { ExternalLink } from '@/components/content/external-link'
import { JsonLd } from '@/components/content/json-ld'
import { GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon, XIcon } from '@/components/ui/icons'
import { profile } from '@/data/profile'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbSchema, webPageSchema } from '@/lib/structured-data'

export const metadata = buildMetadata({
  title: 'Contact',
  description:
    'Get in touch with Faizyab Hussain, an AI-focused full-stack developer and independent product builder based in Karachi, Pakistan.',
  path: '/contact',
})

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: MailIcon,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'faizyabhussain',
    href: profile.links.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'FaizyabHussain07',
    href: profile.links.github,
    icon: GitHubIcon,
    external: true,
  },
  {
    label: 'X',
    value: 'FaizyabHus74391',
    href: profile.links.x,
    icon: XIcon,
    external: true,
  },
]

const topics = [
  'Software projects, especially where AI is genuinely part of the product.',
  'Full-stack or AI engineering work, in a team or as a collaborator.',
  'Remote roles, internships and freelance engagements.',
  'A project, a piece of code or an idea that needs a second opinion.',
  'Anything about how I work, how I learn, or what I have built.',
]

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: '/contact',
          name: 'Contact',
          description: 'Ways to get in touch with Faizyab Hussain.',
          type: 'ContactPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <div className="shell px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          {/* Left: intent and direct channels */}
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-3 max-w-xl font-serif text-[2.25rem] leading-[1.05] tracking-[-0.015em] text-ink sm:text-[3rem]">
              Let&apos;s build something worth shipping.
            </h1>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink-secondary">
              I am glad to hear from people building things, working on
              interesting problems, or simply wanting to compare notes. Email is
              the fastest way to reach me. The form on the right works too.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-7 inline-flex items-center gap-2 font-serif text-[1.5rem] text-ink underline decoration-rule underline-offset-[0.25em] transition-colors hover:text-link hover:decoration-link sm:text-[1.75rem]"
            >
              <MailIcon className="h-5 w-5" />
              {profile.email}
            </a>

            <ul className="mt-8 divide-y divide-rule border-y border-rule">
              {channels.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer noopener' : undefined}
                    className="group flex items-center gap-3 py-3.5 text-[0.9375rem] transition-colors hover:text-link"
                  >
                    <span className="icon-btn">
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-ink-muted">
                        {label}
                      </span>
                      <span className="block truncate text-ink group-hover:text-link">
                        {value}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 py-3.5 text-[0.9375rem]">
                <span className="icon-btn">
                  <MapPinIcon />
                </span>
                <span>
                  <span className="block text-xs text-ink-muted">Based in</span>
                  <span className="block text-ink">
                    {profile.location.city}, {profile.location.country}
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <h2 className="eyebrow">Glad to talk about</h2>
              <ul className="mt-3 space-y-2 text-[0.9375rem] leading-relaxed text-ink-secondary">
                {topics.map((topic) => (
                  <li key={topic} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-gold"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-[0.8125rem] leading-relaxed text-ink-muted">
              Prefer to see the work first?{' '}
              <Link href="/products" className="link">
                Browse the products
              </Link>{' '}
              or{' '}
              <Link href="/about" className="link">
                read the about page
              </Link>
              .
            </p>
          </div>

          {/* Right: form */}
          <div className="card p-5 sm:p-7">
            <div className="border-b border-rule pb-4">
              <h2 className="font-serif text-[1.5rem] leading-tight text-ink">
                Send a message
              </h2>
              <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-secondary">
                Your message is delivered to my email. No account is needed.
              </p>
            </div>
            <div className="pt-5">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Closing */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-[0.9375rem] leading-relaxed text-ink-secondary">
            If none of this fits yet, that is fine. The{' '}
            <Link href="/blog" className="link">
              blog
            </Link>{' '}
            and the{' '}
            <Link href="/now" className="link">
              now page
            </Link>{' '}
            are the easiest way to see what I am working on.
          </p>
          <ExternalLink href={profile.links.portfolio} className="link text-[0.8125rem]">
            Previous portfolio
          </ExternalLink>
        </div>
      </div>
    </>
  )
}
