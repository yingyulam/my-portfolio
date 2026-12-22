import Link from 'next/link'
import type { Project } from '@/lib/data'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-canvas p-7 transition duration-300 hover:-translate-y-1 hover:border-lavender"
    >
      <span className="self-start rounded-full bg-lilac px-3 py-1 font-label text-xs text-plum">
        {project.category}
      </span>
      <h3 className="mt-5 text-2xl leading-snug transition group-hover:text-plum">{project.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{project.summary}</p>
      <span className="mt-6 inline-flex items-center gap-1 text-sm text-plum">
        View project
        <span aria-hidden className="transition group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  )
}
