import Image from 'next/image'

type Props = {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
  /** Load immediately (use for the first, large screenshot) */
  priority?: boolean
  sizes?: string
  /** "photo" drops the browser-style top bar (for photos rather than screenshots) */
  kind?: 'screenshot' | 'photo'
}

/** A screenshot in a simple browser-style frame (or a plain frame for photos), with an optional caption. */
export default function Screenshot({ src, alt, caption, width, height, priority, sizes, kind = 'screenshot' }: Props) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-line bg-canvas">
        {kind === 'screenshot' && (
          <div aria-hidden className="flex gap-1.5 border-b border-line bg-mist px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-lavender" />
            <span className="h-2.5 w-2.5 rounded-full bg-lavender" />
            <span className="h-2.5 w-2.5 rounded-full bg-lavender" />
          </div>
        )}
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes ?? '(min-width: 1200px) 1100px, 100vw'}
          className="block h-auto w-full"
        />
      </div>
      {caption && <figcaption className="mt-3 text-right font-label text-xs text-ink-muted">{caption}</figcaption>}
    </figure>
  )
}
