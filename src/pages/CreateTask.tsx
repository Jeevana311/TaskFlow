import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import { createTask } from '../services/taskService'
import TaskForm, { type TaskFormData } from '../components/TaskForm'
import Toast from '../components/Toast'

export default function CreateTask() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (data: TaskFormData) => {
    setLoading(true)
    setError('')
    try {
      await createTask(data)
      setToast('Task created successfully.')
      setTimeout(() => navigate('/tasks'), 900)
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Failed to create task.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/tasks" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
        <FiArrowLeft size={15} /> Back to Tasks
      </Link>
      <div className="bg-white border border-gray-100 rounded-2xl p-8">
        <h1 className="text-xl font-700 text-gray-900 mb-1">Create New Task</h1>
        <p className="text-sm text-gray-500 mb-7">Fill in the details below to create a new task.</p>
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}
        <TaskForm
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Create Task"
          onCancel={() => navigate('/tasks')}
        />
      </div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  )
}
