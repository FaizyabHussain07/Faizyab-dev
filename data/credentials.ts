export type Credential = {
  title: string
  issuer: string
  note: string
}

/** Certificates and participation records that have actually been issued. */
export const credentials: Credential[] = [
  {
    title: 'Web & App Development Training',
    issuer: 'Saylani Mass IT Training (SMIT)',
    note: 'Completed the Web & App Development programme in January 2026.',
  },
  {
    title: 'MERN Stack Certification',
    issuer: 'Saylani Mass IT Training (SMIT)',
    note: 'Listed in my credentials.',
  },
  {
    title: 'Hackathon Coding Night',
    issuer: 'Saylani Mass IT Training (SMIT)',
    note: 'Certificate of participation.',
  },
  {
    title: 'Technology Internship',
    issuer: 'Kohaq',
    note: 'Three-month remote internship certificate.',
  },
]
