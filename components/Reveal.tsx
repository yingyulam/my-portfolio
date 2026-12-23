'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Fades and lifts its content in the first time it scrolls into view.
 * Styles live in globals.css (.reveal / .is-visible). Visitors who prefer
 * reduced motion see the content straight away.
 */
export default function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect() // animate once only
        }
      },
      // Trigger a little before the element is fully on screen
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  )
}
