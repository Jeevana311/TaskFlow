import { FiAlertTriangle } from 'react-icons/fi'

interface Props {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  loading?: boolean
}

export default function ConfirmModal({ isOpen, onClose, onConfirm, loading }: Props) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full mx-4">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center">
            <FiAlertTriangle size={26} className="text-rose-600" />
          </div>
          <div>
            <h3 className="text-xl font-700 text-gray-900 mb-2">Delete this task?</h3>
            <p className="text-gray-500 text-sm">Are you sure you want to permanently delete this task? This action cannot be undone.</p>
          </div>
          <div className="flex gap-3 w-full mt-2">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-700 font-600 text-sm hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-600 text-sm transition-colors disabled:opacity-60"
            >
              {loading ? 'Deleting...' : 'Delete Task'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
