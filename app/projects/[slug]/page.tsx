import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  return { title: project?.title ?? 'Project not found' }
}

/* Temporary detail page — full layout comes in the Projects step. */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <article className="mx-auto max-w-3xl px-6 pt-16 md:pt-24">
      <Link href="/projects" className="link-draw text-sm text-plum">
        ← All projects
      </Link>
      <p className="mt-10">
        <span className="rounded-full bg-lilac px-3 py-1 font-label text-xs text-plum">{project.category}</span>
      </p>
      <h1 className="mt-5 text-5xl leading-tight">{project.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-ink-muted">{project.summary}</p>

      <div className="mt-14 rounded-2xl border border-dashed border-lavender bg-mist p-6">
        <p className="font-label text-xs uppercase tracking-widest text-plum">Placeholder · planned sections</p>
        <ul className="mt-4 space-y-2 text-sm text-ink-muted">
          {['Overview: role, year, team, tech stack', 'Problem → approach → outcome', 'Screenshots', 'GitHub and demo links'].map(
            (s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden className="text-dusty">—</span>
                {s}
              </li>
            ),
          )}
        </ul>
      </div>
    </article>
  )
}
