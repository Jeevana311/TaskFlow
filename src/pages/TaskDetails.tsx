import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { FiArrowLeft, FiEdit2, FiTrash2, FiCalendar, FiTag, FiAlertCircle, FiCheckCircle } from 'react-icons/fi'
import { getTask, deleteTask } from '../services/taskService'
import StatusBadge from '../components/StatusBadge'
import PriorityBadge from '../components/PriorityBadge'
import CategoryBadge from '../components/CategoryBadge'
import ConfirmModal from '../components/ConfirmModal'
import LoadingSpinner from '../components/LoadingSpinner'
import Toast from '../components/Toast'
import { formatDate, deadlineStatus } from '../utils/dateUtils'

export default function TaskDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showConfirm, setShowConfirm] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    getTask(Number(id))
      .then((r) => setTask(r.data))
      .catch(() => navigate('/tasks'))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteTask(Number(id))
      setToast('Task deleted successfully.')
      setTimeout(() => navigate('/tasks'), 900)
    } catch {
      setToast('Failed to delete task.')
      setDeleting(false)
      setShowConfirm(false)
    }
  }

  if (loading) return <LoadingSpinner text="Loading task..." />
  if (!task) return null

  const ds = deadlineStatus(task.deadline, task.status)

  const detail = (Icon: any, label: string, value: React.ReactNode) => (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={15} className="text-gray-400" />
      </div>
      <div>
        <p className="text-xs text-gray-400 font-500 mb-1">{label}</p>
        <div className="text-sm text-gray-800">{value}</div>
      </div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/tasks" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
        <FiArrowLeft size={15} /> Back to Tasks
      </Link>

      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="px-8 pt-8 pb-6 border-b border-gray-50">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-xl font-700 text-gray-900 mb-2">{task.title}</h1>
              <div className="flex flex-wrap gap-2">
                <CategoryBadge category={task.category} />
                <PriorityBadge priority={task.priority} />
                <StatusBadge status={task.status} />
              </div>
            </div>
            <div className="flex gap-2">
              <Link
                to={`/tasks/${id}/edit`}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-xl text-sm font-600 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <FiEdit2 size={14} /> Edit
              </Link>
              <button
                onClick={() => setShowConfirm(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-50 border border-rose-200 rounded-xl text-sm font-600 text-rose-600 hover:bg-rose-100 transition-colors"
              >
                <FiTrash2 size={14} /> Delete
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 py-6 space-y-6">
          {task.description && (
            <div>
              <p className="text-xs text-gray-400 font-500 mb-2">Description</p>
              <p className="text-sm text-gray-700 leading-relaxed">{task.description}</p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {detail(FiCalendar, 'Deadline', (
              <span className={ds === 'overdue' ? 'text-rose-600 font-600' : ds === 'soon' ? 'text-amber-600 font-600' : ''}>
                {ds === 'overdue' ? <><FiAlertCircle className="inline mr-1 -mt-0.5" size={13}/>OVERDUE · </> : null}
                {ds === 'soon' ? <><FiAlertCircle className="inline mr-1 -mt-0.5" size={13}/>DUE SOON · </> : null}
                {ds === 'completed' ? <><FiCheckCircle className="inline mr-1 -mt-0.5 text-emerald-500" size={13}/></> : null}
                {formatDate(task.deadline)}
              </span>
            ))}
            {detail(FiTag, 'Category', <CategoryBadge category={task.category} />)}
            {detail(FiCalendar, 'Created', formatDate(task.createdAt))}
            {detail(FiCalendar, 'Updated', formatDate(task.updatedAt))}
          </div>
        </div>
      </div>

      <ConfirmModal isOpen={showConfirm} onClose={() => setShowConfirm(false)} onConfirm={handleDelete} loading={deleting} />
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  )
}
