import { Link } from 'react-router-dom'
import { FiCheckSquare, FiArrowRight, FiShield, FiTrendingUp, FiCalendar, FiGrid } from 'react-icons/fi'

const features = [
  { icon: FiCheckSquare,  title: 'Task Management',       desc: 'Create, organise, and track tasks across all categories with full CRUD control.' },
  { icon: FiTrendingUp,   title: 'Progress Tracking',     desc: 'Visual dashboards and statistics that show exactly where you stand.' },
  { icon: FiCalendar,     title: 'Deadline Management',   desc: 'Never miss a due date — overdue and due-soon alerts keep you on track.' },
  { icon: FiShield,       title: 'Secure Authentication', desc: 'JWT-backed auth ensures only you can see and manage your tasks.' },
  { icon: FiGrid,         title: 'Responsive Dashboard',  desc: 'Works beautifully on desktop, tablet, and mobile.' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Nav */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-white/10 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <FiCheckSquare size={15} className="text-white" />
          </div>
          <span className="font-700 text-lg tracking-tight">TaskFlow</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-500 text-white/70 hover:text-white transition-colors px-4 py-2">Login</Link>
          <Link to="/register" className="text-sm font-600 bg-teal-500 hover:bg-teal-400 text-white px-5 py-2 rounded-xl transition-colors">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 max-w-4xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-4 py-1.5 text-xs font-600 text-teal-400 mb-8">
          <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse" />
          For students, by students
        </div>
        <h1 className="text-5xl sm:text-6xl font-700 leading-tight mb-6">
          Manage your tasks.<br />
          <span className="text-teal-400">Track your progress.</span><br />
          Achieve your goals.
        </h1>
        <p className="text-white/60 text-lg max-w-xl mb-10">
          TaskFlow gives you a clean, focused workspace to organise internship tasks, college assignments, placement prep, and personal goals.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white px-7 py-3.5 rounded-xl font-600 transition-colors text-sm"
          >
            Get Started Free <FiArrowRight size={16} />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white/80 hover:text-white px-7 py-3.5 rounded-xl font-600 transition-colors text-sm"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-white/10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-2xl font-700 mb-12 text-white/90">
            Plan. Track. Complete.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/5 hover:bg-white/8 border border-white/10 rounded-2xl p-6 transition-colors">
                <div className="w-10 h-10 bg-teal-500/20 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={20} className="text-teal-400" />
                </div>
                <h3 className="font-600 text-white mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 text-center text-sm text-white/30">
        © 2026 TaskFlow · Built for students
      </footer>
    </div>
  )
}
