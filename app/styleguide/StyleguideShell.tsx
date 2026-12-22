'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'

type Pairing = 'a' | 'b'

const pairings: Record<Pairing, { label: string; vars: CSSProperties }> = {
  a: {
    label: 'Fraunces · Inter · JetBrains Mono',
    vars: {},
  },
  b: {
    label: 'Newsreader · Figtree · IBM Plex Mono',
    vars: {
      '--font-display': 'var(--font-newsreader), Georgia, serif',
      '--font-body': 'var(--font-figtree), system-ui, sans-serif',
      '--font-label': 'var(--font-plex-mono), ui-monospace, monospace',
    } as CSSProperties,
  },
}

export default function StyleguideShell({
  fontClassName,
  children,
}: {
  fontClassName: string
  children: ReactNode
}) {
  const [pairing, setPairing] = useState<Pairing>('a')

  return (
    <div className={`${fontClassName} font-body`} style={pairings[pairing].vars}>
      <div className="sticky top-0 z-10 border-b border-line bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3 font-label text-xs">
          <span className="uppercase tracking-widest text-ink-muted">Styleguide — temporary</span>
          <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="sr-only">Type pairing</legend>
            <span className="text-ink-muted">Type:</span>
            {(Object.keys(pairings) as Pairing[]).map((key) => (
              <button
                key={key}
                onClick={() => setPairing(key)}
                aria-pressed={pairing === key}
                className={`rounded-full border px-3 py-1 transition ${
                  pairing === key ? 'border-plum bg-plum text-canvas' : 'border-line hover:border-dusty'
                }`}
              >
                {key.toUpperCase()}: {pairings[key].label}
              </button>
            ))}
          </fieldset>
        </div>
      </div>
      {children}
    </div>
  )
}
