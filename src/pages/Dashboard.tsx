import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiCheckSquare, FiClock, FiPlay, FiList, FiArrowRight } from 'react-icons/fi'
import { getStatistics, getTasks } from '../services/taskService'
import { useAuth } from '../context/AuthContext'
import StatusBadge from '../components/StatusBadge'
import PriorityBadge from '../components/PriorityBadge'
import LoadingSpinner from '../components/LoadingSpinner'
import { formatDate, deadlineStatus } from '../utils/dateUtils'

interface Stats { total: number; pending: number; inProgress: number; completed: number; completionPercentage: number }

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState<Stats | null>(null)
  const [tasks, setTasks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([getStatistics(), getTasks()])
      .then(([s, t]) => {
        setStats(s.data)
        setTasks(t.data ?? [])
      })
      .catch(() => setError('Unable to load dashboard data. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const recent = [...tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5)
  const upcoming = [...tasks]
    .filter((t) => t.status !== 'COMPLETED')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5)

  const cards = [
    { label: 'Total Tasks',  value: stats?.total ?? 0,      icon: FiList,        color: 'bg-teal-50 text-teal-600' },
    { label: 'Pending',      value: stats?.pending ?? 0,    icon: FiClock,       color: 'bg-amber-50 text-amber-600' },
    { label: 'In Progress',  value: stats?.inProgress ?? 0, icon: FiPlay,        color: 'bg-blue-50 text-blue-600' },
    { label: 'Completed',    value: stats?.completed ?? 0,  icon: FiCheckSquare, color: 'bg-emerald-50 text-emerald-600' },
  ]

  if (loading) return <LoadingSpinner text="Loading dashboard..." />

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {error && (
        <div role="alert" className="bg-rose-50 border border-rose-200 text-rose-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}
      {/* Header */}
      <div>
        <h1 className="text-2xl font-700 text-gray-900">
          Welcome back, {user?.fullName?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">Here's what's happening with your tasks today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${color}`}>
              <Icon size={20} />
            </div>
            <p className="text-3xl font-700 text-gray-900 mb-1">{value}</p>
            <p className="text-sm text-gray-500 font-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Progress + Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Progress */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <h2 className="font-600 text-gray-800 mb-4">Task Completion</h2>
          <div className="flex items-end gap-4 mb-4">
            <span className="text-4xl font-700 text-gray-900">{stats?.completed ?? 0}</span>
            <span className="text-gray-400 text-lg mb-1">/ {stats?.total ?? 0} tasks</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5 mb-2">
            <div
              className="bg-teal-500 h-2.5 rounded-full transition-all duration-700"
              style={{ width: `${stats?.completionPercentage ?? 0}%` }}
            />
          </div>
          <p className="text-sm text-gray-500">{stats?.completionPercentage ?? 0}% complete</p>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <h2 className="font-600 text-gray-800 mb-4">Upcoming Deadlines</h2>
          {upcoming.length === 0 ? (
            <p className="text-sm text-gray-400">No upcoming deadlines.</p>
          ) : (
            <div className="space-y-3">
              {upcoming.map((t: any) => {
                const ds = deadlineStatus(t.deadline, t.status)
                return (
                  <div key={t.id} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-500 text-gray-800 truncate">{t.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {ds === 'overdue' && <span className="text-rose-600 font-600">OVERDUE · </span>}
                        {ds === 'soon' && <span className="text-amber-600 font-600">DUE SOON · </span>}
                        {formatDate(t.deadline)}
                      </p>
                    </div>
                    <PriorityBadge priority={t.priority} />
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
          <h2 className="font-600 text-gray-800">Recent Tasks</h2>
          <Link to="/tasks" className="text-sm text-teal-600 hover:text-teal-700 flex items-center gap-1 font-500">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-sm">No tasks yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-gray-400 font-600 uppercase tracking-wide border-b border-gray-50">
                  <th className="text-left px-6 py-3">Task</th>
                  <th className="text-left px-4 py-3 hidden sm:table-cell">Priority</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">Deadline</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recent.map((t: any) => (
                  <tr key={t.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-500 text-gray-800">{t.title}</p>
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell">
                      <PriorityBadge priority={t.priority} />
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={t.status} />
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell text-sm text-gray-500">
                      {formatDate(t.deadline)}
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        to={`/tasks/${t.id}`}
                        className="text-xs font-600 text-teal-600 hover:text-teal-700"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
