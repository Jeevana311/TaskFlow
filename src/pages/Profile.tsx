import { useEffect, useState } from 'react'
import { FiUser, FiMail, FiCalendar, FiCheckSquare, FiClock, FiPlay } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { getStatistics } from '../services/taskService'
import LoadingSpinner from '../components/LoadingSpinner'
import { formatDate } from '../utils/dateUtils'

export default function Profile() {
  const { user } = useAuth()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getStatistics()
      .then((r) => setStats(r.data))
      .catch(() => setError('Unable to load task statistics. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const statCards = stats ? [
    { label: 'Total Tasks',  value: stats.total,      icon: FiCheckSquare, color: 'text-teal-600 bg-teal-50' },
    { label: 'Completed',    value: stats.completed,   icon: FiCheckSquare, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Pending',      value: stats.pending,     icon: FiClock,       color: 'text-amber-600 bg-amber-50' },
    { label: 'In Progress',  value: stats.inProgress,  icon: FiPlay,        color: 'text-blue-600 bg-blue-50' },
  ] : []

  if (loading) return <LoadingSpinner text="Loading profile..." />

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-700 text-gray-900">Profile</h1>
      {error && (
        <div role="alert" className="bg-rose-50 border border-rose-200 text-rose-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Info Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-8">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-16 h-16 bg-teal-500 rounded-2xl flex items-center justify-center text-white text-2xl font-700">
            {user?.fullName?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-700 text-gray-900">{user?.fullName}</h2>
            <p className="text-sm text-gray-500 mt-0.5">Student Account</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center">
              <FiUser size={15} className="text-gray-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-500">Full Name</p>
              <p className="text-sm font-600 text-gray-800">{user?.fullName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center">
              <FiMail size={15} className="text-gray-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-500">Email</p>
              <p className="text-sm font-600 text-gray-800">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center">
              <FiCalendar size={15} className="text-gray-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-500">Account Created</p>
              <p className="text-sm font-600 text-gray-800">{formatDate(new Date().toISOString())}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border border-gray-100 rounded-2xl p-8">
        <h3 className="font-600 text-gray-800 mb-5">Task Statistics</h3>
        <div className="grid grid-cols-2 gap-4">
          {statCards.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="border border-gray-100 rounded-xl p-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                <Icon size={15} />
              </div>
              <p className="text-2xl font-700 text-gray-900">{value}</p>
              <p className="text-xs text-gray-500 font-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
