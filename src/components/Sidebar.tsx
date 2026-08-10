import { NavLink, useNavigate } from 'react-router-dom'
import {
  FiGrid, FiCheckSquare, FiPlusSquare, FiUser, FiLogOut, FiX,
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

interface Props {
  open: boolean
  onClose: () => void
}

const links = [
  { to: '/dashboard', icon: FiGrid,       label: 'Dashboard' },
  { to: '/tasks',     icon: FiCheckSquare, label: 'My Tasks' },
  { to: '/tasks/new', icon: FiPlusSquare,  label: 'Add Task' },
  { to: '/profile',   icon: FiUser,        label: 'Profile' },
]

export default function Sidebar({ open, onClose }: Props) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full z-40 flex flex-col bg-gray-900 text-white transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        style={{ width: 'var(--sidebar-width)' }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
              <FiCheckSquare size={16} className="text-white" />
            </div>
            <span className="font-700 text-lg tracking-tight">TaskFlow</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-white/60 hover:text-white">
            <FiX size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 flex flex-col gap-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 transition-colors ${
                  isActive
                    ? 'bg-teal-500/20 text-teal-400'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 pb-6">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-500 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
          >
            <FiLogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}
