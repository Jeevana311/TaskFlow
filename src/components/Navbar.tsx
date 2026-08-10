import { FiMenu, FiBell, FiUser } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

interface Props {
  onMenuClick: () => void
}

export default function Navbar({ onMenuClick }: Props) {
  const { user } = useAuth()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 gap-4 sticky top-0 z-20">
      <button
        onClick={onMenuClick}
        className="lg:hidden text-gray-500 hover:text-gray-800 transition-colors"
      >
        <FiMenu size={22} />
      </button>

      <div className="flex-1">
        <p className="text-sm font-500 text-gray-800">
          {greeting}, <span className="text-teal-600 font-600">{user?.fullName?.split(' ')[0] ?? 'Student'}</span> 👋
        </p>
        <p className="text-xs text-gray-400 mt-0.5 hidden sm:block">
          Here's what's happening with your tasks today.
        </p>
      </div>

      <button className="relative text-gray-500 hover:text-gray-800 transition-colors">
        <FiBell size={20} />
      </button>

      <Link
        to="/profile"
        className="flex items-center gap-2 pl-3 border-l border-gray-100 text-gray-700 hover:text-teal-600 transition-colors"
      >
        <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
          <FiUser size={15} className="text-white" />
        </div>
        <span className="text-sm font-500 hidden sm:block">{user?.fullName?.split(' ')[0]}</span>
      </Link>
    </header>
  )
}
