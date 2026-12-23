import type { Metadata } from 'next'
import Image from 'next/image'
import Reveal from '@/components/Reveal'
import { clayGallery } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Beyond Code',
  description: 'Creative projects and interests outside of work and school.',
}

export default function BeyondCodePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <header className="max-w-3xl">
        <p className="rise font-label text-xs uppercase tracking-widest text-dusty">Beyond Code</p>
        <h1 className="rise mt-3 text-4xl leading-tight md:text-5xl" style={{ animationDelay: '60ms' }}>
          Beyond code
        </h1>
        <p className="rise mt-6 text-lg leading-relaxed text-ink-muted" style={{ animationDelay: '120ms' }}>
          Creative projects and interests outside of work and school.
        </p>
      </header>

      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-2xl">{clayGallery.title}</h2>
        <p className="mt-3 max-w-[60ch] leading-relaxed text-ink-muted">{clayGallery.intro}</p>

        {/* Masonry-style columns: each photo keeps its own shape, nothing is cropped */}
        <div className="mt-8 columns-2 gap-4 md:columns-3 md:gap-6">
          {clayGallery.photos.map((photo) => (
            <Reveal key={photo.src} className="mb-4 break-inside-avoid md:mb-6">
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
      </section>
    </div>
  )
}
