import type { Metadata } from 'next'
import ProjectGrid from '@/components/ProjectGrid'
import { projects } from '@/lib/data'

export const metadata: Metadata = { title: 'Projects' }

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <p className="rise font-label text-xs uppercase tracking-widest text-dusty">Projects</p>
      <h1 className="rise mt-3 text-5xl leading-tight md:text-6xl" style={{ animationDelay: '80ms' }}>
        Things I&rsquo;ve built
      </h1>
      <p className="rise mt-6 max-w-[60ch] text-lg leading-relaxed text-ink-muted" style={{ animationDelay: '140ms' }}>
        Professional, academic, personal and community projects. Select a project to read the full story.
      </p>

      <div className="rise mt-12" style={{ animationDelay: '200ms' }}>
        <ProjectGrid projects={projects} />
      </div>
    </div>
  )
}
