import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Image from 'next/image'
import Reveal from '@/components/Reveal'
import { clayGallery, outdoorsGallery, type Photo } from '@/lib/data'

export const metadata: Metadata = pageMetadata({
  title: 'Beyond Code',
  description: 'Creative projects and interests outside of work and school.',
  path: '/beyond-code',
})

/** Deals photos into columns row by row: photo 1 → column 1, photo 2 → column 2, and so on. */
function Gallery({ photos, columns }: { photos: Photo[]; columns: number }) {
  const cols: Photo[][] = Array.from({ length: columns }, () => [])
  photos.forEach((photo, i) => cols[i % columns].push(photo))

  return (
    <div className="flex items-start gap-4 md:gap-6">
      {cols.map((col, c) => (
        <div key={c} className="flex min-w-0 flex-1 flex-col gap-4 md:gap-6">
          {col.map((photo) => (
            <Reveal key={photo.src}>
              <figure>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 768px) 360px, 50vw"
                  className="block h-auto w-full rounded-2xl border border-line"
                />
                {photo.caption && (
                  <figcaption className="mt-2 font-label text-xs text-ink-muted">{photo.caption}</figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      ))}
    </div>
  )
}

/** One titled gallery section, like "Clay handbuilding". */
function GallerySection({ gallery }: { gallery: { title: string; intro: string; photos: Photo[] } }) {
  return (
    <section className="mt-14 border-t border-line pt-10">
      <h2 className="text-2xl">{gallery.title}</h2>
      <p className="mt-3 max-w-[60ch] leading-relaxed text-ink-muted">{gallery.intro}</p>

      {/*
        Masonry gallery: each photo keeps its own shape (nothing is cropped).
        Photos are dealt across the columns left to right, so the first ones in
        the list form the top row. 2 columns on phones, 3 from medium screens up.
      */}
      <div className="mt-8 md:hidden">
        <Gallery photos={gallery.photos} columns={2} />
      </div>
      <div className="mt-8 hidden md:block">
        <Gallery photos={gallery.photos} columns={3} />
      </div>
    </section>
  )
}

export default function BeyondCodePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      {/* No width cap, so the intro line spans the same width as the gallery below */}
      <header>
        <p className="rise font-label text-xs uppercase tracking-widest text-dusty">Beyond Code</p>
        <h1 className="rise mt-3 text-4xl leading-tight md:text-5xl" style={{ animationDelay: '60ms' }}>
          Beyond code
        </h1>
        <p className="rise mt-6 text-lg leading-relaxed text-ink-muted" style={{ animationDelay: '120ms' }}>
          A little glimpse into my interests, hobbies, and the things I enjoy outside of work and school.
        </p>
      </header>

      <GallerySection gallery={clayGallery} />
      <GallerySection gallery={outdoorsGallery} />
    </div>
  )
}
