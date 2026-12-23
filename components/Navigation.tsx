'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { navItems, isActive } from '@/lib/site'
import { personalInfo } from '@/lib/data'

export default function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="border-b border-line bg-canvas">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="group flex items-center gap-3 font-display text-xl tracking-tight transition hover:text-plum">
          {/* YL monogram */}
          <span
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lavender bg-lilac text-base font-semibold tracking-normal text-plum transition group-hover:border-plum group-hover:bg-plum group-hover:text-canvas"
          >
            YL
          </span>
          {personalInfo.name}
        </Link>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8 text-sm">
            {navItems.map(({ href, label }) => {
              const active = isActive(pathname, href)
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={
                      active
                        ? 'border-b-2 border-dusty pb-1 text-plum'
                        : 'link-draw pb-1 text-ink transition hover:text-plum'
                    }
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-full border border-line px-4 py-1.5 font-label text-xs transition hover:border-dusty md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-mist md:hidden">
          <ul className="mx-auto max-w-6xl px-6 py-2">
            {navItems.map(({ href, label }) => {
              const active = isActive(pathname, href)
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`block py-3 font-display text-xl ${active ? 'text-plum' : 'text-ink'}`}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
