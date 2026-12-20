import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi'
import { getTasks, deleteTask } from '../services/taskService'
import StatusBadge from '../components/StatusBadge'
import PriorityBadge from '../components/PriorityBadge'
import CategoryBadge from '../components/CategoryBadge'
import LoadingSpinner from '../components/LoadingSpinner'
import EmptyState from '../components/EmptyState'
import ConfirmModal from '../components/ConfirmModal'
import Toast from '../components/Toast'
import { formatDate, deadlineStatus } from '../utils/dateUtils'

export default function Tasks() {
  const [tasks, setTasks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')
  const [priority, setPriority] = useState('ALL')
  const [category, setCategory] = useState('ALL')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)

  const fetchTasks = () => {
    setLoading(true)
    getTasks()
      .then((r) => setTasks(r.data ?? []))
      .catch(() => {
        setTasks([])
        setToast({ msg: 'Unable to load tasks. Please try again.', type: 'error' })
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchTasks() }, [])

  const filtered = tasks
    .filter((t) => {
      const q = search.toLowerCase()
      if (q && !t.title.toLowerCase().includes(q) && !t.description?.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) return false
      if (status !== 'ALL' && t.status !== status) return false
      if (priority !== 'ALL' && t.priority !== priority) return false
      if (category !== 'ALL' && t.category !== category) return false
      return true
    })
    .sort((a, b) => {
      let va: any = a[sortBy]
      let vb: any = b[sortBy]
      if (sortBy === 'priority') {
        const order: Record<string, number> = { LOW: 1, MEDIUM: 2, HIGH: 3 }
        va = order[a.priority] ?? 0; vb = order[b.priority] ?? 0
      }
      if (sortBy === 'deadline' || sortBy === 'createdAt') {
        va = new Date(va).getTime(); vb = new Date(vb).getTime()
      }
      if (sortBy === 'title') { va = a.title.toLowerCase(); vb = b.title.toLowerCase() }
      return sortDir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1)
    })

  const handleDelete = async () => {
    if (deleteId === null) return
    setDeleting(true)
    try {
      await deleteTask(deleteId)
      setTasks((ts) => ts.filter((t) => t.id !== deleteId))
      setToast({ msg: 'Task deleted successfully.', type: 'success' })
    } catch {
      setToast({ msg: 'Failed to delete task.', type: 'error' })
    } finally {
      setDeleting(false)
      setDeleteId(null)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-700 text-gray-900">My Tasks</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and track all your tasks.</p>
        </div>
        <Link
          to="/tasks/new"
          className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-600 transition-colors"
        >
          <FiPlus size={16} /> Add Task
        </Link>
      </div>

      {/* Search + Filters */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-4">
        {/* Search */}
        <div className="relative">
          <FiSearch size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks by title, description, or category..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
          />
        </div>

        {/* Filters + Sort */}
        <div className="flex flex-wrap gap-3">
          <Select label="Status" value={status} onChange={setStatus}>
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </Select>
          <Select label="Priority" value={priority} onChange={setPriority}>
            <option value="ALL">All Priority</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </Select>
          <Select label="Category" value={category} onChange={setCategory}>
            <option value="ALL">All Category</option>
            {['INTERNSHIP','COLLEGE','PLACEMENT','PERSONAL','OTHER'].map((c) => (
              <option key={c} value={c}>{c.charAt(0)+c.slice(1).toLowerCase()}</option>
            ))}
          </Select>
          <Select label="Sort by" value={sortBy} onChange={setSortBy}>
            <option value="createdAt">Created Date</option>
            <option value="deadline">Deadline</option>
            <option value="priority">Priority</option>
            <option value="title">Title</option>
          </Select>
          <Select label="Order" value={sortDir} onChange={(v) => setSortDir(v as 'asc' | 'desc')}>
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </Select>
        </div>
      </div>

      {/* Table / Cards */}
      {loading ? (
        <LoadingSpinner text="Loading tasks..." />
      ) : filtered.length === 0 ? (
        <EmptyState title="No tasks found" description="Try adjusting your filters or create a new task." action />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block bg-white border border-gray-100 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-gray-400 font-600 uppercase tracking-wide border-b border-gray-100">
                  <th className="text-left px-6 py-3.5">Task</th>
                  <th className="text-left px-4 py-3.5">Category</th>
                  <th className="text-left px-4 py-3.5">Priority</th>
                  <th className="text-left px-4 py-3.5">Status</th>
                  <th className="text-left px-4 py-3.5">Deadline</th>
                  <th className="px-4 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((t: any) => {
                  const ds = deadlineStatus(t.deadline, t.status)
                  return (
                    <tr key={t.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-6 py-4">
                        <p className="text-sm font-500 text-gray-800">{t.title}</p>
                        {t.description && <p className="text-xs text-gray-400 mt-0.5 truncate max-w-xs">{t.description}</p>}
                      </td>
                      <td className="px-4 py-4"><CategoryBadge category={t.category} /></td>
                      <td className="px-4 py-4"><PriorityBadge priority={t.priority} /></td>
                      <td className="px-4 py-4"><StatusBadge status={t.status} /></td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        <span className={ds === 'overdue' ? 'text-rose-600 font-600' : ds === 'soon' ? 'text-amber-600 font-600' : ''}>
                          {ds === 'overdue' && 'OVERDUE · '}
                          {ds === 'soon' && 'DUE SOON · '}
                        </span>
                        {formatDate(t.deadline)}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <Link to={`/tasks/${t.id}`} className="p-1.5 rounded-lg text-gray-400 hover:text-teal-600 hover:bg-teal-50 transition-colors"><FiEye size={15} /></Link>
                          <Link to={`/tasks/${t.id}/edit`} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"><FiEdit2 size={15} /></Link>
                          <button onClick={() => setDeleteId(t.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"><FiTrash2 size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((t: any) => {
              const ds = deadlineStatus(t.deadline, t.status)
              return (
                <div key={t.id} className="bg-white border border-gray-100 rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <p className="font-600 text-gray-800 text-sm">{t.title}</p>
                    <PriorityBadge priority={t.priority} />
                  </div>
                  {t.description && <p className="text-xs text-gray-400 mb-3 line-clamp-2">{t.description}</p>}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <CategoryBadge category={t.category} />
                    <StatusBadge status={t.status} />
                  </div>
                  <div className="flex items-center justify-between">
                    <p className={`text-xs font-500 ${ds === 'overdue' ? 'text-rose-600' : ds === 'soon' ? 'text-amber-600' : 'text-gray-400'}`}>
                      {ds === 'overdue' ? 'OVERDUE · ' : ds === 'soon' ? 'DUE SOON · ' : ''}
                      {formatDate(t.deadline)}
                    </p>
                    <div className="flex gap-2">
                      <Link to={`/tasks/${t.id}`} className="p-1.5 rounded-lg text-gray-400 hover:text-teal-600 hover:bg-teal-50 transition-colors"><FiEye size={15} /></Link>
                      <Link to={`/tasks/${t.id}/edit`} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"><FiEdit2 size={15} /></Link>
                      <button onClick={() => setDeleteId(t.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"><FiTrash2 size={15} /></button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      <ConfirmModal isOpen={deleteId !== null} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

function Select({ label: _label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white text-gray-700 transition"
    >
      {children}
    </select>
  )
}
