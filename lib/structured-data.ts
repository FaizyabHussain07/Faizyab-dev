import type { Project } from '@/lib/types'
import { profile } from '@/data/profile'
import { services } from '@/data/services'
import { SITE, SITE_URL } from '@/lib/site'

/**
 * Schema.org structured data.
 *
 * Only verified public information is emitted. There are no ratings, reviews,
 * prices, awards or aggregate scores anywhere in this file, because none of
 * those would be true.
 */

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    url: SITE_URL,
    description: profile.bio,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    image: `${SITE_URL}/images/faizyab-image.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.city,
      addressRegion: profile.location.region,
      addressCountry: profile.location.countryCode,
    },
    knowsAbout: [
      'Full-stack web development',
      'Artificial Intelligence',
      'Developer tools',
      'SaaS products',
      'API integration',
    ],
    sameAs: [
      profile.links.github,
      profile.links.linkedin,
      profile.links.x,
      profile.links.portfolio,
    ],
  }
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    description: SITE.description,
    inLanguage: SITE.language,
    publisher: { '@id': `${SITE_URL}/#person` },
  }
}

export function webPageSchema({
  path,
  name,
  description,
  type = 'WebPage',
}: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'ProfilePage' | 'ContactPage' | 'CollectionPage'
}) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    isPartOf: { '@id': `${SITE_URL}#website` },
    about: { '@id': `${SITE_URL}#person` },
    inLanguage: SITE.language,
  }
}

export function itemListSchema({
  path,
  name,
  description,
  items,
}: {
  path: string
  name: string
  description: string
  items: { name: string; description?: string; path: string }[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}${path}#list`,
    name,
    description,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'WebPage',
        name: item.name,
        description: item.description,
        url: `${SITE_URL}${item.path}`,
      },
    })),
  }
}

export function serviceListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/services#services`,
    name: 'Development services',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.summary,
        provider: { '@id': `${SITE_URL}/#person` },
        areaServed: {
          '@type': 'Place',
          name: 'Worldwide, remote',
        },
      },
    })),
  }
}

export function breadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

/**
 * FAQ structured data (AEO): used on pages that publish a real Q&A block.
 */
export function faqSchema(
  questions: { question: string; answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function articleSchema({
  title,
  description,
  path,
  date,
  updatedAt,
  keywords,
}: {
  title: string
  description: string
  path: string
  date: string
  updatedAt?: string
  keywords: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}${path}#article`,
    mainEntityOfPage: { '@id': `${SITE_URL}${path}#webpage` },
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    datePublished: date,
    dateModified: updatedAt ?? date,
    author: { '@id': `${SITE_URL}/#person` },
    publisher: { '@id': `${SITE_URL}/#person` },
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${SITE.ogImage}`,
      width: 1200,
      height: 630,
    },
    keywords: keywords.join(', '),
    inLanguage: SITE.language,
    isAccessibleForFree: true,
  }
}

/**
 * `SoftwareApplication` is only used where the project really is an
 * application with a user-facing interface. It deliberately carries no
 * aggregate rating or offer data.
 */
export function softwareApplicationSchema(project: Project) {
  if (!project.liveUrl) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.name,
    description: project.summary,
    url: project.liveUrl,
    applicationCategory: 'WebApplication',
    operatingSystem: 'Any',
    author: { '@id': `${SITE_URL}/#person` },
    ...(project.repoUrl && !project.hideRepoLink
      ? { codeRepository: project.repoUrl }
      : {}),
  }
}
