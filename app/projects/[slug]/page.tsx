import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import FlowDiagram from '@/components/FlowDiagram'
import ProgressTracker from '@/components/ProgressTracker'
import StatusBadge from '@/components/StatusBadge'
import Screenshot from '@/components/Screenshot'
import { projects } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return { title: 'Project not found' }
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    article: {},
  })
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-10">
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

/**
 * Renders text with Markdown-style links: [label](/projects/foo) or [label](https://…).
 * Internal paths open in the same tab; https links open in a new tab.
 */
function WithLinks({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (!m) return part
        const [, label, href] = m
        return href.startsWith('http') ? (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="link-draw text-plum">
            {label}
          </a>
        ) : (
          <Link key={i} href={href} className="link-draw text-plum">
            {label}
          </Link>
        )
      })}
    </>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-4 leading-relaxed">
          <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-dusty" />
          <span>
            <WithLinks text={item} />
          </span>
        </li>
      ))}
    </ul>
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

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  const hasStory = Boolean(
    project.sections ||
      project.progress ||
      project.problem ||
      project.approach ||
      project.diagram ||
      project.results ||
      project.outcome ||
      project.learned,
  )
  const [cover, ...moreImages] = project.images ?? []
  const hasLinks = Boolean(
    project.links?.github || project.links?.demo || project.links?.prototype || project.links?.other?.length,
  )

  return (
    <article className="mx-auto max-w-6xl px-6 pt-12 md:pt-16">
      <Link href="/projects" className="link-draw text-sm text-plum">
        ← All projects
      </Link>

      {/* Header */}
      <header className="mt-10 max-w-4xl">
        <div className="rise flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-lilac px-3 py-1 font-label text-xs text-plum">{project.category}</span>
          {project.status && <StatusBadge status={project.status} />}
        </div>
        <h1 className="rise mt-5 text-3xl leading-tight md:text-4xl" style={{ animationDelay: '80ms' }}>
          {project.title}
        </h1>
        <p className="rise mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-muted" style={{ animationDelay: '140ms' }}>
          {project.summary}
        </p>
      </header>

      {cover && (
        // Photos (e.g. a poster) display narrower than full-width app screenshots
        <div className={`rise mt-12 ${cover.kind === 'photo' ? 'max-w-3xl' : ''}`} style={{ animationDelay: '200ms' }}>
          <Screenshot {...cover} priority sizes={cover.kind === 'photo' ? '(min-width: 800px) 768px, 100vw' : undefined} />
        </div>
      )}

      <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        {/* Facts: first on mobile, right-hand sidebar on large screens */}
        <aside className="lg:order-last">
          <dl className="space-y-7 rounded-2xl border border-line bg-mist p-6 lg:sticky lg:top-8">
            {project.status && (
              <Fact label="Status">
                <StatusBadge status={project.status} />
              </Fact>
            )}
            {project.period && (
              <Fact label="When">
                <span className="whitespace-nowrap">{project.period}</span>
                {project.duration && <span className="block text-sm text-ink-muted">{project.duration}</span>}
              </Fact>
            )}
            {project.role && (
              <Fact label="Role">
                {project.role}
                {project.roleNote && <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.roleNote}</p>}
              </Fact>
            )}
            {project.tech && project.tech.length > 0 && (
              <Fact label="Tech">
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-canvas px-2.5 py-1 font-label text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </Fact>
            )}
            {(hasLinks || project.linksNote) && (
              <Fact label="Links">
                {hasLinks ? (
                  <div className="flex flex-wrap gap-3">
                    {project.links?.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-plum px-4 py-2 text-sm text-canvas transition hover:-translate-y-0.5 hover:bg-ink"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.links?.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-dusty bg-canvas px-4 py-2 text-sm text-plum transition hover:-translate-y-0.5 hover:border-plum"
                      >
                        Live demo ↗
                      </a>
                    )}
                    {project.links?.prototype && (
                      <div>
                        <a
                          href={project.links.prototype}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block rounded-full border border-dusty bg-canvas px-4 py-2 text-sm text-plum transition hover:-translate-y-0.5 hover:border-plum"
                        >
                          View prototype ↗
                        </a>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          An early prototype, not the finished app.
                        </p>
                      </div>
                    )}
                    {project.links?.other?.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-dusty bg-canvas px-4 py-2 text-sm text-plum transition hover:-translate-y-0.5 hover:border-plum"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                ) : null}
                {project.linksNote && (
                  <p className={`text-sm leading-relaxed text-ink-muted ${hasLinks ? 'mt-3' : ''}`}>
                    {project.linksNote}
                  </p>
                )}
              </Fact>
            )}
            {!project.status && !project.period && !project.role && !project.tech && !hasLinks && !project.linksNote && (
              <p className="text-sm text-ink-muted">Project details coming soon.</p>
            )}
          </dl>
        </aside>

        {/* Story */}
        <div className="max-w-[68ch] space-y-14">
          {!hasStory && (
            <div className="rounded-2xl border border-dashed border-lavender bg-mist p-6 text-ink-muted">
              The full write-up for this project is coming soon.
            </div>
          )}

          {project.sections?.map((section) => (
            <Section key={section.title} title={section.title}>
              <div className="space-y-4">
                {section.paragraphs.map((para) => (
                  <p key={para} className="leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </Section>
          ))}

          {project.progress && (
            <Section title="Progress">
              <ProgressTracker stages={project.progress} />
            </Section>
          )}

          {project.problem && (
            <Section title="The problem">
              <p className="leading-relaxed">{project.problem}</p>
            </Section>
          )}

          {project.approach && (
            <Section title="What I did">
              <Bullets items={project.approach} />
            </Section>
          )}

          {moreImages.length > 0 && (
            <Section title="Screenshots">
              <div className="space-y-10">
                {moreImages.map((img) => (
                  <Screenshot key={img.src} {...img} sizes="(min-width: 1024px) 700px, 100vw" />
                ))}
              </div>
            </Section>
          )}

          {project.diagram && (
            <Section title="How it works">
              <FlowDiagram {...project.diagram} />
            </Section>
          )}

          {(project.results || project.outcome) && (
            <Section title="Results">
              {project.results && (
                <dl className="grid gap-4 sm:grid-cols-2">
                  {project.results.map((r) => (
                    <div key={r.label} className="rounded-2xl bg-lilac p-5">
                      <dt className="sr-only">{r.label}</dt>
                      <dd className="font-display text-2xl leading-tight text-plum">{r.value}</dd>
                      <dd className="mt-2 text-sm text-ink-muted">{r.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {project.outcome && (
                <div className={project.results ? 'mt-8' : ''}>
                  <Bullets items={project.outcome} />
                </div>
              )}
            </Section>
          )}

          {project.learned && (
            <Section title="What I learned">
              <Bullets items={project.learned} />
            </Section>
          )}
        </div>
      </div>

      {/* Next project */}
      {next.slug !== project.slug && (
        <nav aria-label="More projects" className="mt-24 border-t border-line pt-10">
          <Link href={`/projects/${next.slug}`} className="group block">
            <span className="font-label text-xs uppercase tracking-widest text-dusty">Next project</span>
            <span className="mt-3 flex items-center gap-3 font-display text-2xl transition group-hover:text-plum">
              {next.title}
              <span aria-hidden className="transition group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </nav>
      )}
    </article>
  )
}
