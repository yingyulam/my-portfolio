import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate, getAllPosts, getPost } from '@/lib/blog'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return pageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    article: { publishedTime: post.date },
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <article className="mx-auto max-w-3xl px-6 pt-12 md:pt-16">
      <Link href="/blog" className="link-draw text-sm text-plum">
        ← All posts
      </Link>

      <header className="mt-8">
        <p className="rise font-label text-xs uppercase tracking-widest text-dusty">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
          {post.draft && <span className="ml-2 text-plum">· Draft (hidden on the live site)</span>}
        </p>
        <h1 className="rise mt-3 text-3xl leading-tight md:text-4xl" style={{ animationDelay: '60ms' }}>
          {post.title}
        </h1>
        {post.tags.length > 0 && (
          <ul className="rise mt-5 flex flex-wrap gap-2" style={{ animationDelay: '120ms' }}>
            {post.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-lavender px-3 py-0.5 font-label text-xs text-plum">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      {/* The post body, written in Markdown. Styles: .blog-prose in globals.css */}
      <div
        className="blog-prose rise mt-10 border-t border-line pt-10"
        style={{ animationDelay: '180ms' }}
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      <div className="mt-16 border-t border-line pt-8">
        <Link href="/blog" className="link-draw text-sm text-plum">
          ← Back to all posts
        </Link>
      </div>
    </article>
  )
}
