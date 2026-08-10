import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiCheckSquare, FiEye, FiEyeOff } from 'react-icons/fi'
import { login as loginApi } from '../services/authService'
import { useAuth } from '../context/AuthContext'
import Toast from '../components/Toast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('All fields are required.'); return }
    setLoading(true)
    try {
      const { data } = await loginApi({ email, password })
      login(data.token, data.user)
      setToast('Login successful!')
      setTimeout(() => navigate('/dashboard'), 600)
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gray-900 text-white p-14">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-teal-500 rounded-xl flex items-center justify-center">
            <FiCheckSquare size={18} className="text-white" />
          </div>
          <span className="font-700 text-xl tracking-tight">TaskFlow</span>
        </div>
        <div>
          <h1 className="text-5xl font-700 leading-tight mb-5">
            Organise your work.<br />
            <span className="text-teal-400">Achieve your goals.</span>
          </h1>
          <p className="text-white/50 text-lg">The student task manager built for internships, college, and beyond.</p>
        </div>
        <p className="text-white/25 text-sm">© 2026 TaskFlow</p>
      </div>

      {/* Right */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
              <FiCheckSquare size={15} className="text-white" />
            </div>
            <span className="font-700 text-lg tracking-tight">TaskFlow</span>
          </div>

          <h2 className="text-2xl font-700 text-gray-900 mb-1">Welcome back</h2>
          <p className="text-gray-500 text-sm mb-8">Sign in to continue to your dashboard.</p>

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm px-4 py-3 rounded-xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-500 text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <FiMail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-500 text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <FiLock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-600 text-sm transition-colors disabled:opacity-60 mt-2"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-teal-600 hover:text-teal-700 font-600">Create one</Link>
          </p>
        </div>
      </div>

      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  )
}
