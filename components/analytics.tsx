'use client'

import Script from 'next/script'

export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
  const src = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC

  if (!domain || !src) return null

  return <Script data-domain={domain} src={src} strategy="afterInteractive" />
}
