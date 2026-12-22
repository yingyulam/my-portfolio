import PagePlaceholder from '@/components/PagePlaceholder'
import { personalInfo } from '@/lib/data'

export default function Home() {
  return (
    <PagePlaceholder
      kicker="Home"
      title={personalInfo.name}
      intro={personalInfo.title}
      plannedSections={[
        'Welcoming introduction',
        'Overview of the site: one entry point per section',
        'Featured projects',
        'Latest journal post',
      ]}
    />
  )
}
