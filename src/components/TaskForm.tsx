import { useState, type FormEvent } from 'react'

export interface TaskFormData {
  title: string
  description: string
  category: string
  priority: string
  status: string
  deadline: string
}

interface Props {
  initial?: Partial<TaskFormData>
  onSubmit: (data: TaskFormData) => Promise<void>
  loading?: boolean
  submitLabel?: string
  onCancel?: () => void
}

export default function TaskForm({ initial, onSubmit, loading, submitLabel = 'Create Task', onCancel }: Props) {
  const [form, setForm] = useState<TaskFormData>({
    title: initial?.title ?? '',
    description: initial?.description ?? '',
    category: initial?.category ?? 'INTERNSHIP',
    priority: initial?.priority ?? 'MEDIUM',
    status: initial?.status ?? 'PENDING',
    deadline: initial?.deadline ?? '',
  })
  const [errors, setErrors] = useState<Partial<TaskFormData>>({})

  const validate = () => {
    const e: Partial<TaskFormData> = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.deadline) e.deadline = 'Deadline is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    await onSubmit(form)
  }

  const field = (key: keyof TaskFormData, value: string) =>
    setForm((f) => ({ ...f, [key]: value }))

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title */}
      <div>
        <label className="block text-sm font-500 text-gray-700 mb-1.5">Task Title *</label>
        <input
          className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 transition ${errors.title ? 'border-rose-400' : 'border-gray-200'}`}
          placeholder="e.g. Build Login API"
          value={form.title}
          onChange={(e) => field('title', e.target.value)}
        />
        {errors.title && <p className="text-rose-500 text-xs mt-1">{errors.title}</p>}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-500 text-gray-700 mb-1.5">Description</label>
        <textarea
          rows={3}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none transition"
          placeholder="Task description..."
          value={form.description}
          onChange={(e) => field('description', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Category */}
        <div>
          <label className="block text-sm font-500 text-gray-700 mb-1.5">Category</label>
          <select
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition"
            value={form.category}
            onChange={(e) => field('category', e.target.value)}
          >
            {['INTERNSHIP', 'COLLEGE', 'PLACEMENT', 'PERSONAL', 'OTHER'].map((c) => (
              <option key={c} value={c}>{c.charAt(0) + c.slice(1).toLowerCase()}</option>
            ))}
          </select>
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-500 text-gray-700 mb-1.5">Priority</label>
          <select
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition"
            value={form.priority}
            onChange={(e) => field('priority', e.target.value)}
          >
            {['LOW', 'MEDIUM', 'HIGH'].map((p) => (
              <option key={p} value={p}>{p.charAt(0) + p.slice(1).toLowerCase()}</option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-500 text-gray-700 mb-1.5">Status</label>
          <select
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition"
            value={form.status}
            onChange={(e) => field('status', e.target.value)}
          >
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        {/* Deadline */}
        <div>
          <label className="block text-sm font-500 text-gray-700 mb-1.5">Deadline *</label>
          <input
            type="date"
            className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition ${errors.deadline ? 'border-rose-400' : 'border-gray-200'}`}
            value={form.deadline}
            onChange={(e) => field('deadline', e.target.value)}
          />
          {errors.deadline && <p className="text-rose-500 text-xs mt-1">{errors.deadline}</p>}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2.5 rounded-xl text-sm font-600 transition-colors disabled:opacity-60 flex-1 sm:flex-none"
        >
          {loading ? 'Saving...' : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2.5 border border-gray-200 rounded-xl text-sm font-600 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
