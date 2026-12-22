import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-24">
      <p className="font-label text-xs uppercase tracking-widest text-dusty">404</p>
      <h1 className="mt-3 text-5xl">This page doesn&rsquo;t exist.</h1>
      <p className="mt-6 text-lg text-ink-muted">It may have moved, or the link may be mistyped.</p>
      <Link
        href="/"
        className="mt-10 inline-block rounded-full bg-plum px-5 py-2.5 text-sm text-canvas transition hover:-translate-y-0.5 hover:bg-ink"
      >
        Back to home
      </Link>
    </div>
  )
}
