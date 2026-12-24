import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { formatDate, getAllPosts, type PostMeta } from '@/lib/blog'

export const metadata: Metadata = pageMetadata({
  title: 'Blog',
  description: 'Writing about technology, learning, career development and personal reflections.',
  path: '/blog',
})

export default function BlogPage() {
  const posts = getAllPosts()

  // Group posts by year, newest year first (posts are already newest first)
  const byYear = new Map<string, PostMeta[]>()
  for (const post of posts) {
    const year = post.date.slice(0, 4)
    byYear.set(year, [...(byYear.get(year) ?? []), post])
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <header className="max-w-3xl">
        <p className="rise font-label text-xs uppercase tracking-widest text-dusty">Blog</p>
        <h1 className="rise mt-3 text-4xl leading-tight md:text-5xl" style={{ animationDelay: '60ms' }}>
          Blog
        </h1>
        <p className="rise mt-6 text-lg leading-relaxed text-ink-muted" style={{ animationDelay: '120ms' }}>
          Writing about technology, learning, career development and personal reflections.
        </p>
      </header>

      {posts.length === 0 ? (
        // Shown until the first post is published
        <div
          className="rise mt-14 max-w-2xl rounded-2xl border border-lavender bg-mist p-8"
          style={{ animationDelay: '180ms' }}
        >
          <p className="font-display text-2xl italic text-plum">More to come...</p>
        </div>
      ) : (
        <div className="rise mt-14 max-w-3xl space-y-12" style={{ animationDelay: '180ms' }}>
          {[...byYear].map(([year, yearPosts]) => (
            <section key={year}>
              <h2 className="border-b border-line pb-3 font-label text-sm tracking-widest text-dusty">{year}</h2>
              <ul>
                {yearPosts.map((post) => (
                  <li key={post.slug} className="border-b border-line">
                    <Link href={`/blog/${post.slug}`} className="group block py-7">
                      <p className="font-label text-xs uppercase tracking-widest text-ink-muted">
                        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
                        {post.draft && <span className="ml-2 text-plum">· Draft</span>}
                      </p>
                      <h3 className="mt-2 text-2xl leading-snug transition group-hover:text-plum">
                        {post.title}
                        <span aria-hidden className="ml-2 inline-block text-dusty transition group-hover:translate-x-1">
                          →
                        </span>
                      </h3>
                      {post.summary && <p className="mt-2 leading-relaxed text-ink-muted">{post.summary}</p>}
                      {post.tags.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-lavender px-3 py-0.5 font-label text-xs text-plum"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
