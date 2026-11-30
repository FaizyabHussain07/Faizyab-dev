export type JourneyEntry = {
  period: string
  title: string
  organization?: string
  detail: string
}

/**
 * The public journey, in order. Education, work and product milestones share
 * one thread because that is how the work actually happened.
 */
export const journey: JourneyEntry[] = [
  {
    period: '2024',
    title: 'Started learning to code',
    detail:
      'Began with HTML, CSS and JavaScript, building small sites to understand how the web actually works rather than collecting tutorials.',
  },
  {
    period: 'Jul 2024 – Oct 2025',
    title: 'Faizyab Al-Quran platform',
    organization: 'Independent build',
    detail:
      'Designed and developed an online learning platform with responsive student-facing interfaces and content organisation.',
  },
  {
    period: 'Sep 2024 – Jan 2026',
    title: 'Web & App Development',
    organization: 'Saylani Mass IT Training',
    detail:
      'Structured training across the interface, the server and the database, ending with a reported performance of 90%.',
  },
  {
    period: 'Aug 2025 – Oct 2025',
    title: 'Frontend development internship',
    organization: 'Kohaq · Remote',
    detail:
      'Three-month internship shipping features and fixing bugs in a collaborative, production-oriented environment.',
  },
  {
    period: 'Dec 2025 – Present',
    title: 'Full-stack developer & AI product builder',
    organization: 'DevWeaveX',
    detail:
      'Building and shipping AI-powered SaaS products, developer tools and full-stack applications end to end.',
  },
  {
    period: '2026',
    title: 'Shipping independent products',
    organization: 'Formivo, DevPass, PasteLink Pro, Slik',
    detail:
      'Product work across form backends, developer verification, private text sharing and project scaffolding, with public launches and deployments.',
  },
  {
    period: 'Sep 2026 – Present',
    title: 'BS Artificial Intelligence',
    organization: 'Dawood University of Engineering & Technology · Section A',
    detail:
      'Started the degree on 1 September 2026 while continuing to build and ship software independently.',
  },
]
