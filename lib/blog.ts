import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

/**
 * Blog posts are Markdown files in content/blog/.
 * The file name becomes the URL: my-post.md → /blog/my-post
 *
 * Each file starts with a details block:
 * ---
 * title: "Post title"
 * date: "2027-01-15"
 * summary: "One sentence for the post list."
 * tags: ["career", "AI"]
 * draft: false
 * ---
 */

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog')

export type PostMeta = {
  slug: string
  title: string
  /** As written in the file, e.g. "2027-01-15" */
  date: string
  summary: string
  tags: string[]
  draft: boolean
  readingMinutes: number
}

export type Post = PostMeta & { html: string }

/** Drafts show while developing locally, and are hidden on the live site. */
const showDrafts = process.env.NODE_ENV !== 'production'

function readPost(fileName: string): Post {
  const slug = fileName.replace(/\.md$/, '')
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), 'utf8')
  const { data, content } = matter(raw)

  const words = content.split(/\s+/).filter(Boolean).length

  return {
    slug,
    title: String(data.title ?? slug),
    // YAML may read an unquoted date as a Date object; keep it as "YYYY-MM-DD"
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ''),
    summary: String(data.summary ?? ''),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(content, { async: false }),
  }
}

/** All visible posts, newest first. */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map(readPost)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post) => {
      const meta: PostMeta & { html?: string } = { ...post }
      delete meta.html // the list only needs the details, not the full text
      return meta
    })
}

/** One post by its slug, or null if it doesn't exist (or is a hidden draft). */
export function getPost(slug: string): Post | null {
  const fileName = `${slug}.md`
  if (!/^[a-z0-9-]+$/i.test(slug) || !fs.existsSync(path.join(POSTS_DIR, fileName))) return null
  const post = readPost(fileName)
  if (post.draft && !showDrafts) return null
  return post
}

/** "2027-01-15" → "Jan 15, 2027" (read as a calendar date, so it never shifts a day) */
export function formatDate(date: string) {
  const d = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return date
  return d.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' })
}
