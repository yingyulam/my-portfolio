import type { Metadata } from 'next'
import { siteDescription } from './site'

/** The link-preview image (public/og-image.png), shared by every page. */
export const ogImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: "Hi, I'm Yingyu Lin — Software Developer · MSCS at Northeastern",
}

/**
 * Title, description and link-preview tags for one page.
 * Every page gets its own preview title and address, plus the shared preview image.
 */
export function pageMetadata({
  title,
  description = siteDescription,
  path,
  article,
}: {
  title: string
  description?: string
  /** The page's address, e.g. "/about" */
  path: string
  /** Set for project pages and blog posts; publishedTime is a date like "2026-12-23" */
  article?: { publishedTime?: string }
}): Metadata {
  const previewTitle = `${title} — Yingyu Lin`
  const shared = {
    siteName: 'Yingyu Lin',
    locale: 'en_CA',
    url: path,
    title: previewTitle,
    description,
    images: [ogImage],
  }

  return {
    title,
    description,
    openGraph: article ? { ...shared, type: 'article', publishedTime: article.publishedTime } : { ...shared, type: 'website' },
    twitter: { card: 'summary_large_image', title: previewTitle, description, images: [ogImage.url] },
  }
}
