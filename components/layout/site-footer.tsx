import Image from 'next/image'
import Link from 'next/link'

import { profile } from '@/data/profile'

const exploreLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const moreLinks = [
  { label: 'Experience', href: '/work' },
  { label: 'Now', href: '/now' },
  { label: 'Uses', href: '/uses' },
  { label: 'RSS feed', href: '/rss.xml' },
]

const socialLinks = [
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'X', href: profile.links.x },
  { label: 'Email', href: profile.links.email },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-rule">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/images/faizyab-logo.png"
                alt=""
                width={30}
                height={30}
                className="h-7 w-7 object-contain"
              />
              <span className="font-serif text-lg text-ink">{profile.name}</span>
            </Link>
            <p className="mt-3 font-serif text-[0.9375rem] italic leading-relaxed text-ink-secondary">
              Build. Ship. Learn. Repeat.
            </p>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-secondary">
              AI-focused full-stack developer and independent product builder
              from Karachi, Pakistan.
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="eyebrow">Explore</h2>
            <ul className="mt-3 space-y-1.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-subtle text-[0.9375rem]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Elsewhere">
            <h2 className="eyebrow">Elsewhere</h2>
            <ul className="mt-3 space-y-1.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="link-subtle text-[0.9375rem]"
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer noopener' }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="More">
            <h2 className="eyebrow">More</h2>
            <ul className="mt-3 space-y-1.5">
              {moreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-subtle text-[0.9375rem]">
                    {link.label}
                  </Link>
                </li>
              ))}
              {profile.resume ? (
                <li>
                  <a
                    href={profile.resume}
                    download
                    className="link-subtle text-[0.9375rem]"
                  >
                    Resume
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-rule pt-6 text-[0.8125rem] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p>
              © {year} {profile.name}. All rights reserved.
            </p>
            <p>
              {profile.location.city}, {profile.location.country}
            </p>
          </div>
          <a
            href="https://verifieddr.com/website/faizyab-me"
            target="_blank"
            rel="noreferrer noopener"
            className="shrink-0"
          >
            <Image
              src="https://verifieddr.com/badge/faizyab-me.svg?metric=truedr"
              alt="Verified DR - Verified Domain Rating for faizyab.me"
              width={207}
              height={68}
              unoptimized
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
