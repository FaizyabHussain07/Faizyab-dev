'use client'

import { useEffect, useRef, useState } from 'react'

import { LinkedInIcon, XIcon } from '@/components/ui/icons'

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[0.8125rem] text-ink-muted">Share</span>
      <a
        href={`https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Share on X"
        title="Share on X"
        className="icon-btn"
      >
        <XIcon />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
        className="icon-btn"
      >
        <LinkedInIcon />
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-9 items-center rounded-lg border border-rule px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink"
      >
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </div>
  )
}
