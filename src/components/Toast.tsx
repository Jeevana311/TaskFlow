import { useEffect } from 'react'
import { FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi'

interface ToastProps {
  message: string
  type?: 'success' | 'error' | 'info'
  onClose: () => void
}

export default function Toast({ message, type = 'success', onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [onClose])

  const icon =
    type === 'success' ? <FiCheckCircle size={18} /> :
    type === 'error'   ? <FiAlertCircle size={18} /> :
                         <FiInfo size={18} />

  return (
    <div className={`toast toast-${type}`}>
      {icon}
      <span>{message}</span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', marginLeft: 8, fontSize: 18, lineHeight: 1 }}>×</button>
    </div>
  )
}
