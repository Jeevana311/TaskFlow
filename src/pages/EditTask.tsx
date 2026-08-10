import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import { getTask, updateTask } from '../services/taskService'
import TaskForm, { type TaskFormData } from '../components/TaskForm'
import LoadingSpinner from '../components/LoadingSpinner'
import Toast from '../components/Toast'

export default function EditTask() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    getTask(Number(id))
      .then((r) => setTask(r.data))
      .catch(() => navigate('/tasks'))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (data: TaskFormData) => {
    setSaving(true)
    setError('')
    try {
      await updateTask(Number(id), data)
      setToast('Task updated successfully.')
      setTimeout(() => navigate('/tasks'), 900)
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Failed to update task.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingSpinner text="Loading task..." />

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/tasks" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
        <FiArrowLeft size={15} /> Back to Tasks
      </Link>
      <div className="bg-white border border-gray-100 rounded-2xl p-8">
        <h1 className="text-xl font-700 text-gray-900 mb-1">Edit Task</h1>
        <p className="text-sm text-gray-500 mb-7">Update the task details below.</p>
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}
        <TaskForm
          initial={{
            title: task.title,
            description: task.description ?? '',
            category: task.category,
            priority: task.priority,
            status: task.status,
            deadline: task.deadline?.slice(0, 10) ?? '',
          }}
          onSubmit={handleSubmit}
          loading={saving}
          submitLabel="Update Task"
          onCancel={() => navigate('/tasks')}
        />
      </div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  )
}
