import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { JsonLd } from '@/components/content/json-ld'
import { ArrowRightIcon, MapPinIcon } from '@/components/ui/icons'
import { now } from '@/data/now'
import { profile } from '@/data/profile'
import { buildMetadata } from '@/lib/metadata'
import { breadcrumbSchema, webPageSchema } from '@/lib/structured-data'

export const metadata = buildMetadata({
  title: 'About · The story so far',
  description:
    'How Faizyab Hussain, an AI-focused full-stack developer and independent product builder from Karachi, went from learning HTML to shipping products of his own.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: '/about',
          name: 'About Faizyab Hussain',
          description:
            'The story behind Faizyab Hussain: how a self-taught start, a training programme and a series of products turned into a career in AI and full-stack development.',
          type: 'ProfilePage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      <div className="shell px-5 py-12 sm:px-8 sm:py-16">
        {/* Opening */}
        <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div>
            <p className="eyebrow">About · Karachi, Pakistan</p>
            <h1 className="mt-3 max-w-2xl font-serif text-[2.25rem] leading-[1.06] tracking-[-0.015em] text-ink sm:text-[3rem]">
              The story so far.
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-[1.0625rem] leading-relaxed text-ink-secondary">
              <p className="first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-[3.25rem] first-letter:leading-[0.85] first-letter:text-ink">
                I&apos;m Faizyab, a developer and independent builder from
                Karachi. I work across full-stack development and AI-powered
                applications, and I&apos;m studying Artificial Intelligence.
              </p>
              <p>
                This page is the long version of that sentence. The short
                version is simple: everything I know about software, I learned
                by building it, breaking it, and writing down what happened
                next. No one handed me a plan. I started with a browser in
                2024, and I have been shipping ever since.
              </p>
            </div>

            <p className="mt-7 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-muted">
              Build. Ship. Learn. Repeat.
            </p>
          </div>

          <aside className="card overflow-hidden">
            {profile.photo ? (
              <div className="relative aspect-[4/5] w-full bg-surface">
                <Image
                  src={profile.photo}
                  alt={profile.photoAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 352px, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-3 px-5 py-3.5">
              <span className="inline-flex items-center gap-1.5 text-[0.8125rem] text-ink-secondary">
                <MapPinIcon className="h-3.5 w-3.5 text-ink-muted" />
                {profile.location.city}, {profile.location.country}
              </span>
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted">
                Since 2024
              </span>
            </div>
          </aside>
        </section>

        {/* Narrative */}
        <article className="mt-16 max-w-3xl border-t border-rule pt-12">
          <Chapter kicker="Chapter one · 2022–2024" title="A browser and no plan">
            <p>
              I finished secondary school in Karachi in 2024, at Happy Palace
              Group of Schools. There was no computer science degree behind
              that gate and no plan for one. What I had was a question — how
              does a website actually work? — and an internet connection.
            </p>
            <p>
              So in 2024 I started with HTML, CSS and JavaScript and built
              small sites with them. Not tutorials collected into folders, but
              pages that had to load, break, and be fixed. That habit, of
              learning something only far enough to use it, is still how I
              work.
            </p>
          </Chapter>

          <Chapter kicker="Chapter two · 2024" title="Learning by shipping">
            <p>
              The first real thing I built was Faizyab Al-Quran, an online
              learning platform for Quranic and academic education. It took
              more than a year, from July 2024 into October 2025, and it taught
              me what a tutorial never could: how content is organised, how a
              student moves through a product, and how much work sits behind a
              simple interface.
            </p>
            <p>
              In September 2024 I joined the Web &amp; App Development
              programme at Saylani Mass IT Training. Over the next year and a
              half it gave structure to what I was already doing on my own —
              the interface, the server, the database, and the full path from
              idea to deployment. I finished it in January 2026.
            </p>
            <p>
              Around the same time I began taking on client work, from
              September 2024 through July 2025. Responsive websites, dashboards,
              full-stack applications. I owned each one from the first
              requirements conversation to the deployed, indexed, reasonably
              fast result. Being responsible for the last mile is a different
              education than building a demo.
            </p>
          </Chapter>

          <Chapter kicker="Chapter three · 2025" title="The first team">
            <p>
              In August 2025 I joined Kohaq for a three-month remote internship
              as a web developer. It was the first time the codebase was not
              mine. I implemented features, fixed other people&apos;s bugs, and
              learned how work moves through a team — reviews, git history,
              deadlines that do not wait for a clean refactor.
            </p>
            <p>
              In December 2025 I moved into a broader role: full-stack developer
              and AI product builder at DevWeaveX, where I still am. I build
              and ship AI-powered SaaS products, developer tools and full-stack
              applications end to end: frontend, backend, database,
              authentication, deployment and the iteration that comes after
              real users arrive.
            </p>
          </Chapter>

          <Chapter kicker="Chapter four · 2026" title="Products of my own">
            <p>
              Somewhere in all of that, the client work and the day job stopped
              being the whole story. I started building things nobody asked me
              to build, because I wanted them to exist.{' '}
              <Link href="/products/formivo" className="link">
                Formivo
              </Link>{' '}
              turns an ordinary form into a lead dashboard.{' '}
              <Link href="/products/devpass" className="link">
                DevPass
              </Link>{' '}
              is an attempt at a verified developer passport.{' '}
              <Link href="/products/paste-link-pro" className="link">
                PasteLink Pro
              </Link>{' '}
              shares text without an account, with expiry and burn-after-read.{' '}
              <Link href="/products/slik" className="link">
                Slik
              </Link>{' '}
              scaffolds a full-stack SaaS starter from the command line, and{' '}
              <Link href="/products/prompraudit" className="link">
                PromptAudit
              </Link>{' '}
              audits websites for search visibility and writes the fixes.
            </p>
            <p>
              They are at different stages — live, in development, prototype —
              and I say so wherever they are listed. Building my own products
              changed how I understand software. A client tells you what they
              want; your own product only tells you whether it is working.
            </p>
          </Chapter>

          <blockquote className="my-12 border-y border-rule py-10 text-center">
            <p className="font-serif text-[1.75rem] leading-tight text-ink sm:text-[2.25rem]">
              &ldquo;Build. Ship. Learn. Repeat.&rdquo;
            </p>
          </blockquote>

          <Chapter kicker="Chapter five · 2026 –" title="Studying intelligence">
            <p>
              On 1 September 2026 I started a BS in Artificial Intelligence at
              Dawood University of Engineering &amp; Technology. It is early — I
              am in Section A, and no completion date exists yet — but it is
              the academic version of a direction the products were already
              pulling me toward.
            </p>
            <p>
              What I want from AI is not a feature bolted onto the side of a
              product. I want the model to be part of how the product works:
              generation, extraction, classification, workflows that fail
              gracefully instead of pretending. That is what I am learning to
              build, and what most of my time goes into now.
            </p>
          </Chapter>

          <Chapter kicker="Chapter six · Next" title="Where this is going">
            <p>
              The near goal is unglamorous: keep shipping software people can
              use, and get better at the parts that never make it into a
              tutorial — reliability, permissions, support, the second version.
            </p>
            <p>
              The longer goal is to become an independent SaaS founder. Software
              that earns its place because it is useful, not because it was
              announced loudly. Builders like Marc Lou and the wider
              build-in-public community are the closest reference I have for
              what that path looks like, and this website is my version of it:
              a record, kept in public, of what I build and what I learn.
            </p>
          </Chapter>
        </article>

        {/* Right now */}
        <section className="mt-16 border-t border-rule pt-12">
          <div className="max-w-2xl">
            <p className="eyebrow">Today</p>
            <h2 className="mt-2 font-serif text-[1.75rem] leading-tight text-ink">
              Where the story is now
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-secondary">
              A quick, honest snapshot, because the paragraphs above will age
              faster than the page does.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <FocusCard
              label="Building"
              items={now.workingOn.slice(0, 3).map((item) => item.title)}
            >
              Products I am actively developing, from a form backend to a
              developer passport.
            </FocusCard>
            <FocusCard label="Learning" items={now.learning.slice(0, 3)}>
              A degree in Artificial Intelligence, alongside the practical side
              of shipping model-backed features.
            </FocusCard>
            <FocusCard label="Looking for" items={now.lookingFor.slice(0, 3)}>
              Remote opportunities, internships and collaborative product work.
            </FocusCard>
          </div>
          <p className="mt-5 text-[0.8125rem] text-ink-muted">
            A more current snapshot lives on the{' '}
            <Link href="/now" className="link">
              now page
            </Link>
            .
          </p>
        </section>

        {/* The formal record */}
        <section className="mt-16 grid gap-8 border-t border-rule pt-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="eyebrow">The receipt</p>
            <h2 className="mt-2 font-serif text-[1.75rem] leading-tight text-ink">
              For the formal version
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-ink-secondary">
              Dates and titles belong on a CV, not in a story. If you want them
              anyway: the training programme, the roles at Kohaq and DevWeaveX,
              the SMIT Web &amp; App Development certificate, the MERN Stack
              certificate, the hackathon participation record and the
              internship certificate all exist and are listed where they should
              be — on the experience page and in the resume.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/work" className="btn btn-secondary">
                Full experience
              </Link>
              <Link href="/products" className="btn btn-secondary">
                See the products
              </Link>
              {profile.resume ? (
                <a href={profile.resume} download className="btn btn-secondary">
                  Download resume
                </a>
              ) : null}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-rule bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-[1.5rem] leading-tight text-ink">
              Working on something interesting?
            </h2>
            <p className="mt-1.5 text-[0.9375rem] text-ink-secondary">
              I am open to remote work, internships and collaborative projects.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Get in touch
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </>
  )
}

function Chapter({
  kicker,
  title,
  children,
}: {
  kicker: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="mt-12 first:mt-0">
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-muted">
        {kicker}
      </p>
      <h2 className="mt-2 font-serif text-[1.75rem] leading-tight text-ink sm:text-[2rem]">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[1.0625rem] leading-[1.75] text-ink-secondary">
        {children}
      </div>
    </section>
  )
}

function FocusCard({
  label,
  items,
  children,
}: {
  label: string
  items: readonly string[]
  children: ReactNode
}) {
  return (
    <div className="card p-5">
      <p className="eyebrow">{label}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-2.5 text-[0.875rem] leading-snug text-ink"
          >
            <span
              aria-hidden="true"
              className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-gold"
            />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-3 border-t border-rule pt-3 text-[0.8125rem] leading-relaxed text-ink-muted">
        {children}
      </p>
    </div>
  )
}
