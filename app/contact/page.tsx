import type { Metadata } from 'next'
import PagePlaceholder from '@/components/PagePlaceholder'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <PagePlaceholder
      kicker="Contact"
      title="Contact"
      intro="Email and professional / social links."
      plannedSections={['Email with a copy button', 'GitHub, LinkedIn and resume links', 'What I’m open to (roles, collaborations)']}
    />
  )
}
