export type NavItem = {
  label: string
  href: string
}

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
]

/** Secondary links shown in the footer. */
export const footerNav: NavItem[] = [
  { label: 'Products', href: '/products' },
  { label: 'Work', href: '/work' },
  { label: 'Now', href: '/now' },
  { label: 'Uses', href: '/uses' },
]
