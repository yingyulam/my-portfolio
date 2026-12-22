/** Small outlined badge for project status, e.g. "In progress". */
export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dusty px-3 py-1 font-label text-xs text-plum">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-dusty" />
      {status}
    </span>
  )
}
