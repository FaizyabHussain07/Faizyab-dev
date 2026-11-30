'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'

import { navigation } from '@/data/navigation'
import { profile } from '@/data/profile'

function isActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu when the route changes.
  const [lastPathname, setLastPathname] = useState(pathname)
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-rule/80 bg-paper/85 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${profile.name} — home`}
          className="flex min-w-0 items-center gap-2.5"
        >
          <Image
            src="/images/faizyab-logo.png"
            alt=""
            width={36}
            height={36}
            priority
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span className="truncate font-serif text-[1.125rem] font-medium tracking-[-0.01em] text-ink">
            {profile.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-[0.6875rem] font-medium uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px bg-ink transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {profile.resume ? (
            <a
              href={profile.resume}
              download
              className="btn btn-secondary"
              aria-label="Download resume (PDF)"
            >
              Resume
            </a>
          ) : null}
        </div>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
          className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[0.8125rem] font-medium text-ink-secondary hover:text-ink md:hidden"
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" className="relative block h-[0.625rem] w-4">
            <span
              className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-150 ${
                open ? 'top-1/2 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-150 ${
                open ? 'top-1/2 -rotate-45' : 'top-2'
              }`}
            />
          </span>
          <span aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="border-t border-rule bg-paper md:hidden"
      >
        <nav aria-label="Primary (mobile)" className="shell py-4">
          <ul className="flex flex-col">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href} className="border-b border-rule last:border-b-0">
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-baseline justify-between py-3 font-serif text-xl ${
                      active ? 'text-ink' : 'text-ink-secondary'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`text-[0.6875rem] uppercase tracking-[0.14em] ${
                        active ? 'text-accent' : 'text-ink-muted'
                      }`}
                    >
                      {active ? 'Here' : ''}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          {profile.resume ? (
            <a
              href={profile.resume}
              download
              className="btn btn-secondary mt-4 w-full"
              aria-label="Download resume (PDF)"
            >
              Download resume
            </a>
          ) : null}
        </nav>
      </div>
    </header>
  )
}
