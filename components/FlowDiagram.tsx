type Node = { title: string; text?: string }

export type Flow = {
  /** Two or more inputs that feed the hub (drawn stacked on the left) */
  sources: Node[]
  /** The step that accepts any of the sources */
  hub: Node
  /** What the hub feeds */
  output: Node
  note?: string
}

function Box({ node, emphasis = false }: { node: Node; emphasis?: boolean }) {
  return (
    <div
      className={`rounded-xl border px-4 py-3 text-center ${
        emphasis ? 'border-dusty bg-lilac' : 'border-line bg-canvas'
      }`}
    >
      <p className="font-display text-base leading-tight">{node.title}</p>
      {node.text && <p className="mt-1 text-xs leading-snug text-ink-muted">{node.text}</p>}
    </div>
  )
}

/** Horizontal arrow that fills its grid cell */
function ArrowRight() {
  return (
    <div aria-hidden className="relative h-full min-h-4">
      <span className="absolute left-0 right-1.5 top-1/2 border-t-2 border-dusty" />
      <span className="absolute right-0 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[5px] border-l-[7px] border-y-transparent border-l-dusty" />
    </div>
  )
}

/**
 * "Fan-in" diagram: several sources → one hub → output.
 * Phones: stacked top to bottom. Larger screens: sources on the left joined by a bracket.
 */
export default function FlowDiagram({ sources, hub, output, note }: Flow) {
  return (
    <figure className="rounded-2xl border border-line bg-mist p-5 sm:p-6">
      {/* Phones */}
      <div className="flex flex-col gap-2 sm:hidden">
        {sources.map((s, i) => (
          <div key={s.title}>
            {i > 0 && <p className="mb-2 text-center font-label text-xs text-dusty">or</p>}
            <Box node={s} />
          </div>
        ))}
        <p aria-hidden className="text-center text-dusty">↓</p>
        <Box node={hub} emphasis />
        <p aria-hidden className="text-center text-dusty">↓</p>
        <Box node={output} />
      </div>

      {/* Tablets and up */}
      <div
        className="hidden items-center sm:grid"
        style={{ gridTemplateColumns: 'minmax(0,1fr) 2.5rem minmax(0,1fr) 2.5rem minmax(0,1fr)' }}
      >
        <div className="flex flex-col gap-4">
          {sources.map((s) => (
            <Box key={s.title} node={s} />
          ))}
        </div>

        {/* Bracket joining the sources, with an arrow into the hub */}
        <div aria-hidden className="relative h-full">
          <span className="absolute bottom-[25%] left-0 top-[25%] w-1/2 rounded-r-lg border-y-2 border-r-2 border-dusty" />
          <span className="absolute left-1/2 right-1.5 top-1/2 border-t-2 border-dusty" />
          <span className="absolute right-0 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[5px] border-l-[7px] border-y-transparent border-l-dusty" />
        </div>

        <Box node={hub} emphasis />
        <ArrowRight />
        <Box node={output} />
      </div>

      {/* Text version for screen readers */}
      <p className="sr-only">
        {sources.map((s) => s.title).join(' or ')} feed into {hub.title}, which feeds {output.title}.
      </p>

      {note && <figcaption className="mt-5 text-right font-label text-xs text-ink-muted">{note}</figcaption>}
    </figure>
  )
}
