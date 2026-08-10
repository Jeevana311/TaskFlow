import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-6">
      <p className="text-8xl font-700 text-gray-200 mb-4">404</p>
      <h1 className="text-2xl font-700 text-gray-900 mb-2">Page not found</h1>
      <p className="text-gray-500 text-sm mb-8">The page you're looking for doesn't exist or has been moved.</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-6 py-2.5 rounded-xl text-sm font-600 transition-colors"
      >
        <FiArrowLeft size={15} /> Go Home
      </Link>
    </div>
  )
}
