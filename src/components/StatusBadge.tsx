interface Props { status: string }

const map: Record<string, { label: string; cls: string }> = {
  PENDING:     { label: 'Pending',     cls: 'bg-amber-100 text-amber-700' },
  IN_PROGRESS: { label: 'In Progress', cls: 'bg-blue-100 text-blue-700' },
  COMPLETED:   { label: 'Completed',   cls: 'bg-emerald-100 text-emerald-700' },
}

export default function StatusBadge({ status }: Props) {
  const { label, cls } = map[status] ?? { label: status, cls: 'bg-gray-100 text-gray-600' }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-600 ${cls}`}>
      {label}
    </span>
  )
}
