import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Newsreader, Figtree, IBM_Plex_Mono } from 'next/font/google'
import StyleguideShell from './StyleguideShell'

/* Alternate pairing, loaded only on this page for comparison. */
const newsreader = Newsreader({ subsets: ['latin'], variable: '--font-newsreader', style: ['normal', 'italic'] })
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono' })

export const metadata: Metadata = {
  title: 'Styleguide',
  robots: { index: false, follow: false },
}

/* ---------- contrast helpers (WCAG 2.x) ---------- */
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
const WHITE = '#ffffff'

/* ---------- palette data ---------- */
type Swatch = { name: string; token: string; hex: string; role: string; added?: boolean }

const palette: Swatch[] = [
  { name: 'White', token: 'canvas', hex: '#ffffff', role: 'Main background' },
  { name: 'Mist', token: 'mist', hex: '#f9f7fc', role: 'Alternate backgrounds' },
  { name: 'Soft lilac', token: 'lilac', hex: '#eee8f6', role: 'Cards, highlights' },
  { name: 'Lavender', token: 'lavender', hex: '#d8c9ea', role: 'Decorative accents' },
  { name: 'Dusty purple', token: 'dusty', hex: '#9679b5', role: 'Active states, decoration, large text' },
  { name: 'Plum', token: 'plum', hex: '#725699', role: 'Links, button fills', added: true },
  { name: 'Charcoal', token: 'ink', hex: '#302a36', role: 'Main text' },
  { name: 'Charcoal muted', token: 'ink-muted', hex: '#6b6473', role: 'Secondary text', added: true },
  { name: 'Line', token: 'line', hex: '#e7e2ee', role: 'Borders, dividers', added: true },
]

/* Static class map so Tailwind can see every class name. */
const bg: Record<string, string> = {
  canvas: 'bg-canvas', mist: 'bg-mist', lilac: 'bg-lilac', lavender: 'bg-lavender', dusty: 'bg-dusty',
  plum: 'bg-plum', ink: 'bg-ink', 'ink-muted': 'bg-ink-muted', line: 'bg-line',
}

function SwatchChip({ s }: { s: Swatch }) {
  const ratio = contrast(s.hex, WHITE)
  const grade = ratio >= 4.5 ? 'OK for text' : ratio >= 3 ? 'Large text only' : 'Not for text'
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-canvas">
      <div className={`h-20 border-b border-line ${bg[s.token]}`} />
      <div className="space-y-0.5 p-3">
        <p className="flex items-center gap-2 text-sm font-medium">
          {s.name}
          {s.added && (
            <span className="rounded bg-lilac px-1.5 py-px font-label text-[10px] font-normal text-plum">added</span>
          )}
        </p>
        <p className="font-label text-xs text-ink-muted">{s.hex}</p>
        <p className="text-xs text-ink-muted">{s.role}</p>
        {s.token !== 'canvas' && (
          <p className="font-label text-[11px] text-ink-muted">
            {ratio.toFixed(1)}:1 on white · {grade}
          </p>
        )}
      </div>
    </div>
  )
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="font-label text-xs uppercase tracking-widest text-dusty">{kicker}</p>
      <h2 className="mt-2 text-3xl">{title}</h2>
    </div>
  )
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="mt-2 font-label text-[11px] text-ink-muted">{children}</p>
}

export default function StyleguidePage() {
  return (
    <StyleguideShell fontClassName={`${newsreader.variable} ${figtree.variable} ${plexMono.variable}`}>
      {/* Intro — white */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16">
        <p className="font-label text-xs uppercase tracking-widest text-dusty">Visual direction · v2</p>
        <h1 className="mt-3 max-w-3xl text-5xl leading-tight md:text-6xl">
          Bright, airy and clean, with a{' '}
          <span className="underline decoration-lavender decoration-[6px] underline-offset-[6px]">touch of lilac</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
          This page is for reviewing the White &amp; Soft Lilac palette, type and small interactions in context. Use
          the toggle above to compare type pairings. All copy here is placeholder.
        </p>
      </section>

      {/* Palette — mist band, to show alternate backgrounds */}
      <section className="border-y border-line bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading kicker="01 — Palette" title="Colours" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {palette.map((s) => (
              <SwatchChip key={s.token} s={s} />
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Items marked <span className="font-label text-plum">added</span> are my additions. Plum is a deeper dusty
            purple: the original <span className="font-label">#9679B5</span> is too light for small text or white
            button labels.
          </p>

          <h3 className="mb-4 mt-14 text-2xl">Balance</h3>
          <div className="flex h-14 overflow-hidden rounded-xl border border-line" role="img" aria-label="Colour proportions">
            <div className="bg-canvas" style={{ flex: 62 }} />
            <div className="bg-mist" style={{ flex: 12 }} />
            <div className="bg-ink" style={{ flex: 16 }} />
            <div className="bg-lilac" style={{ flex: 5 }} />
            <div className="bg-lavender" style={{ flex: 2.5 }} />
            <div className="bg-plum" style={{ flex: 2.5 }} />
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Roughly 75% white and mist, 15% charcoal text, 10% lilac and purple. Purple shows up only where something is
            interactive or worth noticing.
          </p>
        </div>
      </section>

      {/* Type — white */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading kicker="02 — Typography" title="Type scale" />
        <div className="space-y-6 border-y border-line py-8">
          {[
            ['Display · 60', <p key="d" className="font-display text-6xl leading-none">Yingyu Lin</p>],
            ['H1 · 48', <p key="h1" className="font-display text-5xl">Things I&rsquo;ve built</p>],
            ['H2 · 30', <p key="h2" className="font-display text-3xl">Beyond code, <em>with clay</em></p>],
            [
              'Body · 18',
              <p key="b" className="max-w-[68ch] text-lg leading-relaxed">
                Body copy sits at a comfortable reading width of about 68 characters. This is placeholder text to show
                rhythm and line length. Your real introduction will go here once we design the Home page together.
              </p>,
            ],
            ['Label · 12', <p key="l" className="font-label text-xs uppercase tracking-widest text-ink-muted">Next.js · TypeScript · 2026</p>],
          ].map(([label, sample]) => (
            <div key={label as string} className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline">
              <span className="font-label text-xs text-ink-muted">{label}</span>
              {sample}
            </div>
          ))}
        </div>
      </section>

      {/* Components — mist band */}
      <section className="border-y border-line bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading kicker="03 — In context" title="Interface pieces" />

          {/* Nav */}
          <div className="rounded-2xl border border-line bg-canvas px-6 py-4">
            <nav className="flex flex-wrap items-center justify-between gap-4" aria-label="Sample navigation">
              <span className="font-display text-xl">Yingyu Lin</span>
              <ul className="flex flex-wrap gap-6 text-sm">
                {['About', 'Projects', 'Beyond Code', 'Journal', 'Contact'].map((item) => (
                  <li key={item}>
                    {item === 'Projects' ? (
                      <span className="border-b-2 border-dusty pb-1 text-plum">{item}</span>
                    ) : (
                      <span className="link-draw cursor-pointer">{item}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <Caption>Nav · active page in plum with a dusty-purple underline; others draw an underline on hover</Caption>

          {/* Buttons + tags */}
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button className="rounded-full bg-plum px-5 py-2.5 text-sm text-canvas transition hover:-translate-y-0.5 hover:bg-ink">
              Primary action
            </button>
            <button className="rounded-full border border-dusty px-5 py-2.5 text-sm text-plum transition hover:-translate-y-0.5 hover:bg-lilac">
              Secondary action
            </button>
            <a href="#" className="link-draw text-sm text-plum">
              Text link →
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 font-label text-xs">
            {['Professional', 'Academic', 'Personal', 'Hackathon', 'Community'].map((t) => (
              <span key={t} className="rounded-full bg-lilac px-2.5 py-1 text-plum">
                {t}
              </span>
            ))}
            <span className="rounded-full border border-line bg-canvas px-2.5 py-1 text-ink-muted">TypeScript</span>
            <span className="rounded-full border border-line bg-canvas px-2.5 py-1 text-ink-muted">React</span>
          </div>
          <Caption>Buttons, links, category tags (lilac) and tech tags (outline)</Caption>

          {/* Cards + journal */}
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <a
                href="#"
                className="group block overflow-hidden rounded-2xl border border-line bg-canvas transition duration-300 hover:-translate-y-1 hover:border-lavender"
              >
                <div className="aspect-[16/10] overflow-hidden bg-lilac">
                  <div className="flex h-full items-center justify-center font-label text-xs text-plum transition duration-500 group-hover:scale-[1.03]">
                    [ project screenshot ]
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between font-label text-xs text-ink-muted">
                    <span className="rounded-full bg-lilac px-2.5 py-0.5 text-plum">Professional</span>
                    <span>Year</span>
                  </div>
                  <h3 className="mt-3 text-2xl">Project title</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    One-line summary of the project — placeholder until we add your real projects.
                  </p>
                  <p className="mt-4 font-label text-xs text-ink-muted">Tech · Stack · Here</p>
                  <span className="mt-4 inline-block text-sm text-plum transition group-hover:translate-x-1">
                    View project →
                  </span>
                </div>
              </a>
              <Caption>Project card · white on mist, lifts and gains a lavender border on hover (no heavy shadow)</Caption>
            </div>

            <div>
              <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-canvas">
                {['First placeholder post title', 'Second placeholder post title', 'Third placeholder post title'].map(
                  (t, i) => (
                    <li key={t}>
                      <a href="#" className="group grid grid-cols-[5rem_1fr] gap-4 px-5 py-5 transition hover:bg-mist">
                        <span className="font-label text-xs text-ink-muted">Mon DD</span>
                        <span>
                          <span className="font-display text-xl transition group-hover:text-plum">{t}</span>
                          <span className="mt-1 block font-label text-xs text-ink-muted">tag · {i + 4} min read</span>
                        </span>
                      </a>
                    </li>
                  ),
                )}
              </ul>
              <Caption>Journal list · title turns plum on hover</Caption>

              <blockquote className="mt-10 border-l-4 border-lavender bg-lilac px-6 py-5">
                <p className="font-display text-2xl italic leading-snug">
                  &ldquo;A pull quote from a journal post would sit on soft lilac like this.&rdquo;
                </p>
                <footer className="mt-3 font-label text-xs text-plum">— Placeholder</footer>
              </blockquote>
              <Caption>Pull quote · soft lilac with a lavender rule</Caption>
            </div>
          </div>
        </div>
      </section>

      {/* Closing band — white, shows a callout */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-2xl bg-lilac px-8 py-10 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl">A highlight block</h2>
            <p className="mt-2 text-ink-muted">For a call-to-action, like &ldquo;Get in touch&rdquo; at the end of a page.</p>
          </div>
          <button className="mt-6 rounded-full bg-plum px-5 py-2.5 text-sm text-canvas transition hover:-translate-y-0.5 hover:bg-ink md:mt-0">
            Primary action
          </button>
        </div>
      </section>
    </StyleguideShell>
  )
}
