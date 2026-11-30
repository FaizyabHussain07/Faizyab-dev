import { experience } from '@/data/experience'
import { profile } from '@/data/profile'
import { publishedProjects } from '@/data/projects'
import { serviceFaqs, services } from '@/data/services'
import { getPublishedArticles } from '@/lib/content'
import { SITE, SITE_URL } from '@/lib/site'

function articleBody(body: string): string {
  return body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, `[$1](${SITE_URL}$2)`)
    .trim()
}

export function buildLlmsTxt(): string {
  const articles = getPublishedArticles()
  const topics = [...new Set(articles.flatMap((article) => article.tags))].sort()

  return `# ${SITE.name}

> ${SITE.description}

## Canonical website

${SITE_URL}/

## Identity

- Name: ${profile.name}
- Role: ${profile.role}
- Location: ${profile.location.city}, ${profile.location.country}
- Email: ${profile.email}
- GitHub: ${profile.links.github}
- LinkedIn: ${profile.links.linkedin}
- X: ${profile.links.x}

## Services

${services.map((service) => `- ${service.title}: ${service.summary}`).join('\n')}

## Products

${publishedProjects
  .map(
    (project) =>
      `- ${project.name}: ${project.summary} Status: ${project.status.replace(/-/g, ' ')}. ${SITE_URL}/products/${project.slug}`
  )
  .join('\n')}

## Writing

- ${articles.length} published articles: ${SITE_URL}/blog
- Topics: ${topics.join(', ')}
- RSS: ${SITE_URL}/rss.xml

## Main links

- About: ${SITE_URL}/about
- Services: ${SITE_URL}/services
- Products: ${SITE_URL}/products
- Blog: ${SITE_URL}/blog
- Experience: ${SITE_URL}/work
- Now: ${SITE_URL}/now
- Uses: ${SITE_URL}/uses
- Contact: ${SITE_URL}/contact
- Sitemap: ${SITE_URL}/sitemap.xml
`
}

export function buildLlmsFullTxt(): string {
  const articles = getPublishedArticles()
  const latestArticle = articles[0]
  const lastUpdated = latestArticle?.updatedAt ?? latestArticle?.date

  return `# ${SITE.name} — complete website text

> Canonical website: ${SITE_URL}/
> Last content update: ${lastUpdated ?? 'not recorded'}
> This file is generated from the same published content as the website.

## Site overview

${SITE.description}

## Home

${profile.bio}

Primary calls to action:
- Explore services: ${SITE_URL}/services
- Browse products: ${SITE_URL}/products
- Read writing: ${SITE_URL}/blog
- Get in touch: ${SITE_URL}/contact

## About

${profile.aboutIntro}

About page: ${SITE_URL}/about

## Services

${services
  .map(
    (service) => `### ${service.title}

${service.summary}

Deliverables:
${service.deliverables.map((item) => `- ${item}`).join('\n')}

Technologies: ${service.technologies.join(', ')}`
  )
  .join('\n\n')}

### Frequently asked questions

${serviceFaqs.map((faq) => `#### ${faq.question}\n\n${faq.answer}`).join('\n\n')}

Services page: ${SITE_URL}/services

## Experience

${experience
  .map(
    (entry) =>
      `### ${entry.organization} — ${entry.role}\n\n${entry.period}\n\n${entry.summary}${
        entry.responsibilities?.length
          ? `\n\n${entry.responsibilities.map((item) => `- ${item}`).join('\n')}`
          : ''
      }`
  )
  .join('\n\n')}

Experience page: ${SITE_URL}/work

## Products

${publishedProjects
  .map(
    (project) => `### ${project.name}

- Status: ${project.status.replace(/-/g, ' ')}
- Category: ${project.category}
- Role: ${project.role}
- Technologies: ${project.technologies.join(', ')}
- URL: ${SITE_URL}/products/${project.slug}${project.liveUrl ? `\n- Live website: ${project.liveUrl}` : ''}

${project.description}

${project.problem ? `Problem: ${project.problem}\n\n` : ''}Contribution: ${project.contribution}${
      project.results?.length
        ? `\n\nShipped:\n${project.results.map((item) => `- ${item}`).join('\n')}`
        : ''
    }`
  )
  .join('\n\n')}

Products archive: ${SITE_URL}/products

## Articles

${articles
  .map(
    (article) => `### ${article.title}

- Published: ${article.date}
- Category: ${article.category}
- Tags: ${article.tags.join(', ')}
- URL: ${SITE_URL}/blog/${article.slug}

${article.description}

${articleBody(article.body)}`
  )
  .join('\n\n---\n\n')}

## Contact

- Email: ${profile.email}
- GitHub: ${profile.links.github}
- LinkedIn: ${profile.links.linkedin}
- X: ${profile.links.x}
- Location: ${profile.location.city}, ${profile.location.country}
- Contact page: ${SITE_URL}/contact

## Feeds and discovery

- Sitemap: ${SITE_URL}/sitemap.xml
- RSS: ${SITE_URL}/rss.xml
- Robots: ${SITE_URL}/robots.txt
`
}
