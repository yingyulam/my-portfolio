import Link from 'next/link'
import type { Project } from '@/lib/data'
import StatusBadge from '@/components/StatusBadge'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-canvas p-7 transition duration-300 hover:-translate-y-1 hover:border-lavender"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-lilac px-3 py-1 font-label text-xs text-plum">{project.category}</span>
          {project.status && <StatusBadge status={project.status} />}
        </span>
        {project.period && <span className="font-label text-xs text-ink-muted">{project.period}</span>}
      </div>
      <h3 className="mt-5 text-2xl leading-snug transition group-hover:text-plum">{project.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{project.summary}</p>
      {project.tech && project.tech.length > 0 && (
        <p className="mt-5 font-label text-xs leading-relaxed text-ink-muted">
          {project.tech.slice(0, 4).join(' · ')}
          {project.tech.length > 4 && ` · +${project.tech.length - 4}`}
        </p>
      )}
      <span className="mt-6 inline-flex items-center gap-1 text-sm text-plum">
        View project
        <span aria-hidden className="transition group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  )
}
