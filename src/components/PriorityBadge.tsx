interface Props { priority: string }

const map: Record<string, { label: string; cls: string }> = {
  LOW:    { label: 'Low',    cls: 'bg-gray-100 text-gray-600' },
  MEDIUM: { label: 'Medium', cls: 'bg-violet-100 text-violet-700' },
  HIGH:   { label: 'High',   cls: 'bg-rose-100 text-rose-700' },
}

export default function PriorityBadge({ priority }: Props) {
  const { label, cls } = map[priority] ?? { label: priority, cls: 'bg-gray-100 text-gray-600' }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-600 ${cls}`}>
      {label}
    </span>
  )
}
