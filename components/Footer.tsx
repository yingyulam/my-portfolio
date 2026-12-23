import Link from 'next/link'
import { navItems } from '@/lib/site'
import { personalInfo } from '@/lib/data'
import { icons } from '@/components/SocialIcons'

export default function Footer() {
  const links = [
    { href: `mailto:${personalInfo.email}`, label: 'Email', Icon: icons.email },
    { href: personalInfo.github, label: 'GitHub', Icon: icons.github },
    { href: personalInfo.linkedin, label: 'LinkedIn', Icon: icons.linkedin },
    { href: '/resume.pdf', label: 'Resume', Icon: icons.resume },
  ]

  return (
    <footer className="mt-24 border-t border-line bg-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl">{personalInfo.name}</p>
          <p className="mt-2 text-sm text-ink-muted">{personalInfo.title}</p>
        </div>

        <nav aria-label="Footer">
          <p className="font-label text-xs uppercase tracking-widest text-dusty">Pages</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="link-draw hover:text-plum">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-label text-xs uppercase tracking-widest text-dusty">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map(({ href, label, Icon }) => {
              const external = href.startsWith('http')
              return (
                <li key={label}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-2.5 hover:text-plum"
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="flex w-4 justify-center text-plum">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="link-draw group-hover:[background-size:100%_1.5px] group-focus-visible:[background-size:100%_1.5px]">
                      {label}
                      {external && <span aria-hidden> ↗</span>}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-5 font-label text-xs text-ink-muted">
          © {new Date().getFullYear()} {personalInfo.name}
        </p>
      </div>
    </footer>
  )
}
