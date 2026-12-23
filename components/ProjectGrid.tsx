'use client'

import { useState } from 'react'
import ProjectCard from '@/components/ProjectCard'
import type { Project, ProjectCategory } from '@/lib/data'

const order: ProjectCategory[] = ['Professional', 'Academic', 'Personal', 'Hackathon', 'Community']

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All')

  // Only offer categories that actually have projects.
  const categories = order.filter((c) => projects.some((p) => p.category === c))
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {(['All', ...categories] as const).map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length
          const active = filter === c
          return (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                active ? 'border-plum bg-plum text-canvas' : 'border-line text-ink hover:border-dusty hover:text-plum'
              }`}
            >
              {c}
              <span className={`ml-2 font-label text-xs ${active ? 'text-lavender' : 'text-ink-muted'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  )
}
