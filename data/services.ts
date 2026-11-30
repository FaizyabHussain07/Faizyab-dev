export type ServiceOffering = {
  title: string
  summary: string
  deliverables: string[]
  technologies: string[]
}

/**
 * Services I actually work on. No testimonials, client logos, prices or
 * invented engagement counts live here: the offer is the capability itself.
 */
export const services: ServiceOffering[] = [
  {
    title: 'Full-Stack Web Development',
    summary:
      'Complete web applications, from the interface through the API, database, authentication and deployment. Built as a single coherent system rather than a collection of disconnected parts.',
    deliverables: [
      'Production-ready React and Next.js applications',
      'Database schema, authentication and access rules',
      'Deployment, SEO foundations and performance passes',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'],
  },
  {
    title: 'SaaS Product Development',
    summary:
      'Independent SaaS products taken from idea to a deployed, usable application: accounts, dashboards, data models, onboarding and the workflows that make the product repeatable.',
    deliverables: [
      'Multi-user application architecture',
      'Dashboards, settings and account flows',
      'Product documentation and pricing-page implementation',
    ],
    technologies: ['Next.js', 'Supabase', 'Stripe-ready flows', 'Vercel'],
  },
  {
    title: 'AI Integration & LLM Applications',
    summary:
      'Practical AI features built around existing models: generation, extraction, classification and agent-style workflows with clear failure states instead of novelty demos.',
    deliverables: [
      'LLM-backed product features with typed boundaries',
      'Prompt design, structured output and evaluation',
      'AI-assisted internal workflows',
    ],
    technologies: ['OpenAI-compatible APIs', 'OpenRouter', 'TypeScript', 'Node.js'],
  },
  {
    title: 'API Development & Backend Systems',
    summary:
      'APIs designed to be consumed: predictable endpoints, validation at the boundary, access control in the data layer, and documentation an integrator can follow without asking.',
    deliverables: [
      'REST endpoints with validation and error contracts',
      'Row-level security and role-based permissions',
      'Webhook handling, retries and background jobs',
    ],
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'Automation & Workflow Integration',
    summary:
      'Connecting the tools a business already runs on so that repetitive work stops being manual: content pipelines, notifications, data sync and scheduled jobs.',
    deliverables: [
      'Integration scripts and scheduled jobs',
      'Third-party API connections',
      'Notifications, webhooks and data synchronisation',
    ],
    technologies: ['Node.js', 'Serverless functions', 'Webhooks', 'Redis'],
  },
  {
    title: 'Developer Tools & Internal Systems',
    summary:
      'Small, sharp tools for developers and teams: CLIs, internal dashboards, admin panels and utilities that remove setup work or make an operation visible.',
    deliverables: [
      'CLI tools and project scaffolder configuration',
      'Admin panels and internal dashboards',
      'Documentation and developer experience',
    ],
    technologies: ['Node.js', 'TypeScript', 'React', 'Tailwind CSS'],
  },
]

export const serviceFaqs = [
  {
    question: 'What can you build as a full-stack developer?',
    answer:
      'Full-stack web applications, SaaS products, AI-powered features, APIs and backend systems, automation, and developer tools. Each engagement ends with something deployed and usable.',
  },
  {
    question: 'How do you start a project?',
    answer:
      'A short email thread or call to scope the problem, followed by a clear plan: what gets built, what it costs and when it ships. Work starts once the scope is agreed.',
  },
  {
    question: 'Do you work with startups and small businesses?',
    answer:
      'Yes. Early-stage products, SaaS ideas that need a first working version, and small businesses that need a website or internal tool are all a fit.',
  },
  {
    question: 'Where are you based and do you work remotely?',
    answer:
      'I am based in Karachi, Pakistan and work remotely. Communication happens over email, call or the tool your team already uses.',
  },
]
