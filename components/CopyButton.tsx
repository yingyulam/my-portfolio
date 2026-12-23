'use client'

import { useState } from 'react'

/** Copies `text` to the clipboard and briefly confirms. */
export default function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked (e.g. on plain http); the address is still visible to copy by hand.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-dusty bg-canvas px-4 py-1.5 text-sm text-plum transition hover:border-plum"
    >
      <span aria-live="polite">{copied ? 'Copied ✓' : label}</span>
    </button>
  )
}
