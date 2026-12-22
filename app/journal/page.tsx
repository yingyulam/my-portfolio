import type { Metadata } from 'next'
import PagePlaceholder from '@/components/PagePlaceholder'

export const metadata: Metadata = { title: 'Journal' }

export default function JournalPage() {
  return (
    <PagePlaceholder
      kicker="Journal"
      title="Journal"
      intro="Writing about technology, learning, career development and personal reflections."
      plannedSections={[
        'Posts written as Markdown files in the project',
        'List of posts grouped by year: date, title, tags, reading time',
        'Single-column article pages',
      ]}
    />
  )
}
