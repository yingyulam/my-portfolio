import type { Metadata } from 'next'
import PagePlaceholder from '@/components/PagePlaceholder'

export const metadata: Metadata = { title: 'Beyond Code' }

export default function BeyondCodePage() {
  return (
    <PagePlaceholder
      kicker="Beyond Code"
      title="Beyond Code"
      intro="Creative interests, hobbies and personal experiences."
      plannedSections={['Clay handbuilding: photo gallery with captions', 'Travel: places and photos', 'Other interests (to be decided)']}
    />
  )
}
