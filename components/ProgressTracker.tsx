export type StageStatus = 'done' | 'current' | 'upcoming'
export type Stage = { name: string; status: StageStatus }

const statusLabel: Record<StageStatus, string> = {
  done: 'Completed',
  current: 'In progress',
  upcoming: 'Not started',
}

/** The circle for each stage: ✓ when done, the stage number otherwise. */
function Marker({ stage, index }: { stage: Stage; index: number }) {
  const styles: Record<StageStatus, string> = {
    done: 'border-dusty bg-lilac text-plum',
    current: 'border-plum bg-plum text-canvas ring-4 ring-lavender',
    upcoming: 'border-line bg-canvas text-ink-muted',
  }
  return (
    <span
      aria-hidden
      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-label text-xs ${styles[stage.status]}`}
    >
      {stage.status === 'done' ? '✓' : index + 1}
    </span>
  )
}

function StatusLabel({ status, compact = false }: { status: StageStatus; compact?: boolean }) {
  if (status === 'current' && compact) {
    return <span className="font-label text-xs font-medium text-plum">{statusLabel[status]}</span>
  }
  if (status === 'current') {
    return (
      <span className="inline-block rounded-full bg-plum px-2.5 py-0.5 font-label text-xs text-canvas">
        {statusLabel[status]}
      </span>
    )
  }
  return (
    <span className={`font-label text-xs ${status === 'done' ? 'text-plum' : 'text-ink-muted'}`}>
      {statusLabel[status]}
    </span>
  )
}

/** Line leading out of a stage: solid once that stage is done, dashed grey otherwise. */
function connectorClass(status: StageStatus) {
  return status === 'done' ? 'border-dusty' : 'border-dashed border-line'
}

/**
 * Development progress through a sequence of stages.
 * Phones: a vertical timeline. Larger screens: a horizontal stepper.
 */
export default function ProgressTracker({ stages }: { stages: Stage[] }) {
  const currentIndex = stages.findIndex((s) => s.status === 'current')
  const current = stages[currentIndex]

  return (
    <figure className="rounded-2xl border border-line bg-mist p-5 sm:p-6">
      {current && (
        <p className="mb-6 text-sm text-ink-muted">
          Currently in <span className="font-medium text-plum">{current.name}</span>, stage {currentIndex + 1} of{' '}
          {stages.length}.
        </p>
      )}

      {/* Phones: vertical */}
      <ol className="md:hidden">
        {stages.map((stage, i) => (
          <li key={stage.name} className="relative flex gap-4 pb-6 last:pb-0">
            {i < stages.length - 1 && (
              <span
                aria-hidden
                className={`absolute bottom-0 left-[1.075rem] top-9 border-l-2 ${connectorClass(stage.status)}`}
              />
            )}
            <Marker stage={stage} index={i} />
            <div className="pt-1.5">
              <p className={`leading-tight ${stage.status === 'upcoming' ? 'text-ink-muted' : 'font-medium text-ink'}`}>
                {stage.name}
              </p>
              <div className="mt-1.5">
                <StatusLabel status={stage.status} />
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* Tablets and up: horizontal */}
      <ol
        className="hidden md:grid"
        style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}
      >
        {stages.map((stage, i) => (
          <li key={stage.name} className="relative flex flex-col items-center px-1 text-center">
            {i < stages.length - 1 && (
              <span
                aria-hidden
                className={`absolute left-1/2 top-[1.075rem] w-full border-t-2 ${connectorClass(stage.status)}`}
              />
            )}
            <Marker stage={stage} index={i} />
            <p
              className={`mt-3 text-sm leading-tight ${stage.status === 'upcoming' ? 'text-ink-muted' : 'font-medium text-ink'}`}
            >
              {stage.name}
            </p>
            <div className="mt-2">
              <StatusLabel status={stage.status} compact />
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}
