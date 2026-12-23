import Image from 'next/image'
import Link from 'next/link'
import ProjectCard from '@/components/ProjectCard'
import { clayGallery, highlights, personalInfo, projects } from '@/lib/data'

export default function Home() {
  const featured = projects.filter((p) => p.featured)
  // Clay piece shown beside the highlights, linking to the Beyond Code page
  const clayPick = clayGallery.photos.find((p) => p.src.endsWith('monster.jpg'))

  return (
    <>
      {/* Intro */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-14 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-16 md:pb-32 md:pt-24 lg:grid-cols-[1fr_minmax(0,26rem)]">
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-label text-xs text-ink-muted">
            <span aria-hidden className="h-2 w-2 rounded-full bg-dusty" />
            {personalInfo.degree} student at {personalInfo.school}
          </p>

          <h1 className="rise mt-8 text-4xl leading-[1.05] md:text-5xl" style={{ animationDelay: '80ms' }}>
            <span className="mb-1 block text-base italic text-dusty">Hi, I&rsquo;m</span>
            {personalInfo.name}
          </h1>
          <p className="rise mt-3 font-display text-xl italic text-dusty md:text-2xl" style={{ animationDelay: '140ms' }}>
            Software developer
          </p>

          <p
            className="rise mt-10 max-w-[60ch] text-lg leading-relaxed text-ink-muted"
            style={{ animationDelay: '220ms' }}
          >
            {personalInfo.intro}
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: '300ms' }}>
            <Link
              href="/projects"
              className="rounded-full bg-plum px-6 py-3 text-sm text-canvas transition hover:-translate-y-0.5 hover:bg-ink"
            >
              View projects
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-dusty px-6 py-3 text-sm text-plum transition hover:-translate-y-0.5 hover:bg-lilac"
            >
              About me
            </Link>
          </div>

          <p className="rise mt-5 text-sm text-ink-muted" style={{ animationDelay: '360ms' }}>
            {personalInfo.seeking}
          </p>
        </div>

        {/* Photo: a lavender block sits offset behind it, so lilac frames the yellow */}
        <div className="rise relative mx-auto w-full max-w-xs md:max-w-none" style={{ animationDelay: '200ms' }}>
          <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-lavender" />
          {/* White backing so the translucent photo fades evenly toward white, not toward the lavender block */}
          <div className="group relative overflow-hidden rounded-[2rem] bg-canvas">
            <Image
              src="/profile.jpg"
              alt="Yingyu Lin smiling in a sun hat, holding sunflowers in a sunflower field"
              width={1200}
              height={1500}
              priority
              sizes="(min-width: 1024px) 26rem, (min-width: 768px) 22rem, 20rem"
              className="aspect-[4/5] w-full object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
            />
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-y border-line bg-mist">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-label text-xs uppercase tracking-widest text-dusty">Selected work</p>
              <h2 className="mt-2 text-3xl">Featured projects</h2>
            </div>
            <Link href="/projects" className="link-draw text-sm text-plum">
              All projects →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Highlights: articles and features, each opening in a new tab */}
      {highlights.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <h2 className="text-3xl">Highlights</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {highlights.map((h) => (
              <li key={h.href}>
                <a
                  href={h.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-line bg-canvas p-7 transition hover:-translate-y-1 hover:border-lavender hover:shadow-[0_12px_30px_-18px_rgba(114,86,153,0.45)]"
                >
                  <p className="font-label text-xs uppercase tracking-widest text-dusty">
                    {h.source} · {h.date}
                  </p>
                  <h3 className="mt-3 text-xl leading-snug transition group-hover:text-plum">{h.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-muted">{h.summary}</p>
                  {h.quote && (
                    <blockquote className="mt-5 border-l-2 border-lavender pl-4 font-display italic leading-relaxed text-plum">
                      &ldquo;{h.quote}&rdquo;
                    </blockquote>
                  )}
                  <span className="mt-auto pt-6 text-sm text-plum">
                    Read the article <span aria-hidden>↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
            {clayPick && (
              <li>
                <Link
                  href="/beyond-code"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-canvas transition hover:-translate-y-1 hover:border-lavender hover:shadow-[0_12px_30px_-18px_rgba(114,86,153,0.45)] sm:flex-row"
                >
                  {/* Photo: on top on phones, on the left from small screens up */}
                  <div className="relative aspect-[4/3] shrink-0 sm:aspect-auto sm:w-2/5">
                    <Image
                      src={clayPick.src}
                      alt={clayPick.alt}
                      fill
                      sizes="(min-width: 768px) 220px, (min-width: 640px) 40vw, 100vw"
                      className="object-cover object-[center_35%]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="font-label text-xs uppercase tracking-widest text-dusty">Beyond code</p>
                    <h3 className="mt-3 text-xl leading-snug transition group-hover:text-plum">Clay handbuilding</h3>
                    <p className="mt-3 leading-relaxed text-ink-muted">
                      Away from the keyboard, I make things with clay, like my Hygge Monster.
                    </p>
                    <span className="mt-auto pt-6 text-sm text-plum">
                      See more in Beyond Code{' '}
                      <span aria-hidden className="inline-block transition group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            )}
          </ul>
        </section>
      )}

      {/* Call to action */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl bg-lilac px-8 py-12 md:flex md:items-center md:justify-between md:gap-10 md:px-12">
          <div>
            <h2 className="text-3xl">Let&rsquo;s connect</h2>
            <p className="mt-3 max-w-[48ch] text-ink-muted">{personalInfo.seeking}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 md:mt-0 md:shrink-0">
            <Link
              href="/contact"
              className="rounded-full bg-plum px-6 py-3 text-sm text-canvas transition hover:-translate-y-0.5 hover:bg-ink"
            >
              Get in touch
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-dusty bg-canvas px-6 py-3 text-sm text-plum transition hover:-translate-y-0.5 hover:border-plum"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
