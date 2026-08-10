import { Link } from 'react-router-dom'
import { FiClipboard } from 'react-icons/fi'

interface Props {
  title?: string
  description?: string
  action?: boolean
}

export default function EmptyState({
  title = 'No tasks yet',
  description = 'Create your first task and start tracking your progress.',
  action = true,
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center">
        <FiClipboard size={28} className="text-teal-500" />
      </div>
      <div className="text-center">
        <h3 className="text-lg font-600 text-gray-800 mb-1">{title}</h3>
        <p className="text-gray-500 text-sm max-w-xs">{description}</p>
      </div>
      {action && (
        <Link
          to="/tasks/new"
          className="mt-2 bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-600 transition-colors"
        >
          + Create Task
        </Link>
      )}
    </div>
  )
}
