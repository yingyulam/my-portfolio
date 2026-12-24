import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import SocialIcons from '@/components/SocialIcons'
import StatusBadge from '@/components/StatusBadge'
import { aboutBio, aboutStory, education, experience, personalInfo, research, skills, volunteer, type TimelineEntry } from '@/lib/data'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: `Background, education and experience of ${personalInfo.name}.`,
  path: '/about',
})

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-10">
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-label text-xs uppercase tracking-widest text-dusty">{label}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  )
}

/** Vertical timeline: a dot per entry, joined by a line. */
function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol>
      {entries.map((entry, i) => (
        <li key={entry.title + entry.period} className="relative pb-10 pl-9 last:pb-0">
          {i < entries.length - 1 && (
            <span
              aria-hidden
              className={`absolute bottom-0 left-[0.4375rem] border-l-2 border-lavender ${
                entry.featured ? 'top-[2.75rem]' : 'top-6'
              }`}
            />
          )}
          <span
            aria-hidden
            className={`absolute left-0 h-4 w-4 rounded-full border-2 ${
              entry.featured ? 'top-[1.75rem] border-plum bg-plum ring-4 ring-lavender' : 'top-1.5 border-dusty bg-lilac'
            }`}
          />
          {/* Featured entries sit in a soft panel for a little extra emphasis.
              The text fades in on scroll; the timeline line and dot stay in place. */}
          <Reveal>
            <div className={entry.featured ? 'rounded-2xl border border-lavender bg-mist p-5' : ''}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl leading-snug">
                  {entry.title}
                  {entry.status && <StatusBadge status={entry.status} />}
                </h3>
                <span className="whitespace-nowrap font-label text-xs text-ink-muted">{entry.period}</span>
              </div>
              {(entry.org || entry.place) && (
                <p className="mt-1 text-ink-muted">
                  {entry.org}
                  {entry.org && entry.place && ' · '}
                  {entry.place}
                </p>
              )}
              {entry.topic && (
                <p className="mt-3">
                  <span className="font-label text-xs uppercase tracking-widest text-dusty">Research topic</span>
                  <span className="mt-1 block font-display text-lg italic leading-snug text-plum">{entry.topic}</span>
                </p>
              )}
              {entry.highlights && (
                <ul className="mt-3 space-y-2">
                  {entry.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-dusty" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              {entry.link &&
                (entry.link.href.startsWith('http') ? (
                  <a
                    href={entry.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw mt-3 inline-block text-sm text-plum"
                  >
                    {entry.link.label} ↗
                  </a>
                ) : (
                  <Link href={entry.link.href} className="link-draw mt-3 inline-block text-sm text-plum">
                    {entry.link.label} →
                  </Link>
                ))}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      {/* Header */}
      <header className="max-w-3xl">
        <h1 className="rise text-4xl leading-tight md:text-5xl">About me</h1>
        <p className="rise mt-6 text-lg leading-relaxed text-ink-muted" style={{ animationDelay: '80ms' }}>
          From plant science research to software development.
        </p>
      </header>

      <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        {/* At a glance: first on phones, right-hand sidebar on large screens */}
        <aside className="rise lg:order-last" style={{ animationDelay: '140ms' }}>
          <figure className="mb-8 max-w-xs lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-line bg-canvas">
              <Image
                src="/about/kardium.jpg"
                alt="Yingyu Lin standing in front of the Kardium logo on an office wall"
                width={1000}
                height={1250}
                sizes="(min-width: 1024px) 20rem, 20rem"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-right font-label text-xs text-ink-muted">During my co-op at Kardium</figcaption>
          </figure>
          <dl className="space-y-7 rounded-2xl border border-line bg-mist p-6 lg:sticky lg:top-8">
            <Fact label="Based in">{personalInfo.location}</Fact>
            <Fact label="Currently">
              <span className="block">{personalInfo.degree} student</span>
              <span className="block">{personalInfo.school}</span>
              <span className="block text-ink-muted">Expected May 2027</span>
            </Fact>
            <Fact label="Also goes by">{personalInfo.nickname}</Fact>
            <Fact label="Find me">
              <div className="mt-1">
                <SocialIcons />
              </div>
            </Fact>
          </dl>
        </aside>

        {/* Main column */}
        <div className="max-w-[68ch] space-y-16">
          {/* Intro and story: one even rhythm */}
          <div className="rise text-lg leading-relaxed" style={{ animationDelay: '140ms' }}>
            <div className="space-y-6">
              {aboutBio.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {aboutStory.map((part) => (
              <section key={part.title} className="mt-10">
                {/* Each heading and paragraph fades in as it scrolls into view */}
                <Reveal>
                  <h2 className="mb-3 text-xl font-semibold">{part.title}</h2>
                </Reveal>
                <div className="space-y-6">
                  {part.paragraphs.map((para) => (
                    <Reveal key={para}>
                      <p>{para}</p>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <Section title="Professional experience">
            <Timeline entries={experience} />
          </Section>

          <Section title="Research experience">
            <Timeline entries={research} />
          </Section>

          <Section title="Education">
            <Timeline entries={education} />
          </Section>

          <Section title="Volunteer experience">
            <Timeline entries={volunteer} />
          </Section>

          <Section title="Skills">
            <div className="space-y-7">
              {skills.map(({ group, items }) => (
                <Reveal key={group}>
                  <h3 className="font-label text-xs uppercase tracking-widest text-dusty">{group}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item} className="rounded-full border border-line bg-canvas px-3 py-1 font-label text-xs">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </Section>
        </div>
      </div>

      {/* Call to action */}
      <section className="mt-24">
        <div className="rounded-3xl bg-lilac px-8 py-12 md:flex md:items-center md:justify-between md:gap-10 md:px-12">
          <div>
            <h2 className="text-3xl">Let&rsquo;s connect</h2>
            <p className="mt-3 max-w-[48ch] text-ink-muted">{personalInfo.seeking}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 md:mt-0 md:shrink-0">
            <Link
              href="/contact"
              className="rounded-full bg-plum px-6 py-3 text-sm text-canvas transition hover:-translate-y-0.5 hover:bg-ink"
            >
              Get in touch
            </Link>
            <Link
              href="/projects"
              className="rounded-full border border-dusty bg-canvas px-6 py-3 text-sm text-plum transition hover:-translate-y-0.5 hover:border-plum"
            >
              View projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
