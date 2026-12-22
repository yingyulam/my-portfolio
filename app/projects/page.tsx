import type { Metadata } from 'next'
import PagePlaceholder from '@/components/PagePlaceholder'

export const metadata: Metadata = { title: 'Projects' }

export default function ProjectsPage() {
  return (
    <PagePlaceholder
      kicker="Projects"
      title="Projects"
      intro="Professional, academic, personal and community projects."
      plannedSections={[
        'Filter by category: Professional · Academic · Personal · Community',
        'Grid of project cards (image, category, year, summary, tech)',
        'Each card opens a detail page with the full story and GitHub / demo links',
      ]}
    />
  )
}
