import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMail, FiLock, FiCheckSquare, FiEye, FiEyeOff } from 'react-icons/fi'
import { register as registerApi } from '../services/authService'
import Toast from '../components/Toast'

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState('')
  const [apiError, setApiError] = useState('')
  const navigate = useNavigate()

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.fullName.trim()) e.fullName = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Minimum 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setApiError('')
    if (!validate()) return
    setLoading(true)
    try {
      await registerApi({ fullName: form.fullName, email: form.email, password: form.password })
      setToast('Registration successful! Please log in.')
      setTimeout(() => navigate('/login'), 1400)
    } catch (err: any) {
      setApiError(err.response?.data?.message ?? 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const field = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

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
            Start tracking<br />
            <span className="text-teal-400">your tasks today.</span>
          </h1>
          <p className="text-white/50 text-lg">Join students managing internship tasks, assignments, and personal goals with TaskFlow.</p>
        </div>
        <p className="text-white/25 text-sm">© 2026 TaskFlow</p>
      </div>

      {/* Right */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
              <FiCheckSquare size={15} className="text-white" />
            </div>
            <span className="font-700 text-lg tracking-tight">TaskFlow</span>
          </div>

          <h2 className="text-2xl font-700 text-gray-900 mb-1">Create your account</h2>
          <p className="text-gray-500 text-sm mb-8">Free forever. No credit card required.</p>

          {apiError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm px-4 py-3 rounded-xl mb-6">
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-500 text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <FiUser size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={form.fullName}
                  onChange={field('fullName')}
                  placeholder="John Doe"
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition ${errors.fullName ? 'border-rose-400' : 'border-gray-200'}`}
                />
              </div>
              {errors.fullName && <p className="text-rose-500 text-xs mt-1">{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-500 text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <FiMail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={field('email')}
                  placeholder="you@example.com"
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition ${errors.email ? 'border-rose-400' : 'border-gray-200'}`}
                />
              </div>
              {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-500 text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <FiLock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={field('password')}
                  placeholder="Min. 6 characters"
                  className={`w-full pl-10 pr-10 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition ${errors.password ? 'border-rose-400' : 'border-gray-200'}`}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-rose-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-500 text-gray-700 mb-1.5">Confirm Password</label>
              <div className="relative">
                <FiLock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  value={form.confirm}
                  onChange={field('confirm')}
                  placeholder="Repeat password"
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white transition ${errors.confirm ? 'border-rose-400' : 'border-gray-200'}`}
                />
              </div>
              {errors.confirm && <p className="text-rose-500 text-xs mt-1">{errors.confirm}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-600 text-sm transition-colors disabled:opacity-60 mt-2"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-teal-600 hover:text-teal-700 font-600">Sign in</Link>
          </p>
        </div>
      </div>

      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  )
}
