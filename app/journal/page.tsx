import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Writing about technology, learning, career development and personal reflections.',
}

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <header className="max-w-3xl">
        <p className="rise font-label text-xs uppercase tracking-widest text-dusty">Journal</p>
        <h1 className="rise mt-3 text-4xl leading-tight md:text-5xl" style={{ animationDelay: '60ms' }}>
          Journal
        </h1>
        <p className="rise mt-6 text-lg leading-relaxed text-ink-muted" style={{ animationDelay: '120ms' }}>
          Writing about technology, learning, career development and personal reflections.
        </p>
      </header>

      {/* Shown until the first post is published */}
      <div
        className="rise mt-14 max-w-2xl rounded-2xl border border-lavender bg-mist p-8"
        style={{ animationDelay: '180ms' }}
      >
        <p className="font-display text-2xl italic text-plum">More to come...</p>
      </div>
    </div>
  )
}
