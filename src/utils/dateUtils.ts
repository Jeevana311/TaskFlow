export function formatDate(dateStr: string) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function deadlineStatus(deadline: string, status: string) {
  if (status === 'COMPLETED') return 'completed'
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(deadline)
  const diff = Math.ceil((due.getTime() - today.getTime()) / 86400000)
  if (diff < 0) return 'overdue'
  if (diff <= 2) return 'soon'
  return 'normal'
}
