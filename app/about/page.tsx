import type { Metadata } from 'next'
import PagePlaceholder from '@/components/PagePlaceholder'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <PagePlaceholder
      kicker="About"
      title="About"
      intro="Background, education and professional experience."
      plannedSections={[
        'Short personal introduction (and photo)',
        '“At a glance” sidebar: location, current focus, education',
        'Experience and education timeline',
        'Skills',
        'Resume download',
      ]}
    />
  )
}
