import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import type { ReactNode } from 'react'
import Link from 'next/link'
import CopyButton from '@/components/CopyButton'
import { icons } from '@/components/SocialIcons'
import { personalInfo } from '@/lib/data'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch with Yingyu Lin by email, LinkedIn, or GitHub.',
  path: '/contact',
})

/** One "open to" card. */
function OpenTo({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="rounded-2xl border border-line p-6">
      <h3 className="text-xl">{title}</h3>
      <div className="mt-3 space-y-3 leading-relaxed text-ink-muted">{children}</div>
    </li>
  )
}

export default function ContactPage() {
  const elsewhere = [
    { href: personalInfo.linkedin, label: 'LinkedIn', Icon: icons.linkedin, external: true },
    { href: personalInfo.github, label: 'GitHub', Icon: icons.github, external: true },
    { href: '/resume.pdf', label: 'Resume (PDF)', Icon: icons.resume, external: true },
  ]

  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <header className="max-w-3xl">
        <p className="rise font-label text-xs uppercase tracking-widest text-dusty">Contact</p>
        <h1 className="rise mt-3 text-4xl leading-tight md:text-5xl" style={{ animationDelay: '60ms' }}>
          Let&rsquo;s connect
        </h1>
        <p className="rise mt-6 text-lg leading-relaxed text-ink-muted" style={{ animationDelay: '120ms' }}>
          Email me, or find me on LinkedIn and GitHub. I&rsquo;m based in {personalInfo.location}.
        </p>
      </header>

      <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        {/* Contact card: first on phones, right-hand column on large screens */}
        <aside className="rise lg:order-last" style={{ animationDelay: '180ms' }}>
          <div className="rounded-2xl border border-line bg-mist p-6 lg:sticky lg:top-8">
            <p className="font-label text-xs uppercase tracking-widest text-dusty">Email</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="link-draw mt-3 inline-flex items-center gap-2.5 break-all text-plum"
            >
              <icons.email className="h-4 w-4 shrink-0" />
              {personalInfo.email}
            </a>
            <div className="mt-4">
              <CopyButton text={personalInfo.email} label="Copy email" />
            </div>

            <p className="mt-8 font-label text-xs uppercase tracking-widest text-dusty">Elsewhere</p>
            <ul className="mt-3 space-y-3">
              {elsewhere.map(({ href, label, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group inline-flex items-center gap-2.5 text-plum"
                  >
                    <span className="flex w-4 justify-center">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="link-draw group-hover:[background-size:100%_1.5px] group-focus-visible:[background-size:100%_1.5px]">
                      {label} <span aria-hidden>↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section className="rise" style={{ animationDelay: '240ms' }}>
          <h2 className="text-2xl">What I&rsquo;m open to</h2>
          <ul className="mt-6 space-y-5">
            <OpenTo title="Software developer and software engineer roles">
              <p>Junior and entry-level software developer or software engineer positions, starting in 2027.</p>
            </OpenTo>
            <OpenTo title="Volunteering for the community">
              <p>
                Volunteer projects with non-profits and community groups where my software skills can help, like the{' '}
                <Link href="/projects/pac-hot-lunch-helper" className="link-draw text-plum">
                  PAC Hot Lunch Helper
                </Link>{' '}
                I&rsquo;m building for a local school&rsquo;s Parent Advisory Council.
              </p>
            </OpenTo>
          </ul>
        </section>
      </div>
    </div>
  )
}
