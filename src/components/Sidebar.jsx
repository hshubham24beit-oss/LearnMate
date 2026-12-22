import { NavLink } from 'react-router-dom'
import {
  IconHome,
  IconDashboard,
  IconBook,
  IconQuiz,
  IconTarget,
  IconChat,
  IconSparkles,
  IconChart,
  IconX,
} from './Icons'

const navItems = [
  { to: '/', label: 'Home', icon: IconHome, end: true },
  { to: '/dashboard', label: 'Dashboard', icon: IconDashboard },
  { to: '/subjects', label: 'Subjects', icon: IconBook },
  { to: '/quiz', label: 'Assessment', icon: IconQuiz },
  { to: '/recommendations', label: 'Recommendations', icon: IconTarget },
  { to: '/tutor', label: 'AI Tutor', icon: IconChat },
  { to: '/practice', label: 'Practice Questions', icon: IconSparkles },
  { to: '/progress', label: 'Progress', icon: IconChart },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-purple-100 bg-white shadow-sm transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-18 items-center justify-between border-b border-purple-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white shadow-sm">
              <IconSparkles width={22} height={22} />
            </div>
            <div>
              <p className="text-lg font-bold leading-tight text-gray-900">
                LearnMate <span className="text-purple-600">AI</span>
              </p>
              <p className="text-[11px] font-medium tracking-wide text-gray-500">
                Personalized Learning
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-purple-50 hover:text-purple-700 lg:hidden"
            aria-label="Close menu"
          >
            <IconX />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            Menu
          </p>
          <ul className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-purple-600 text-white shadow-sm'
                          : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
                      }`
                    }
                  >
                    <Icon width={18} height={18} />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-purple-100 p-4">
          <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-violet-500 p-4 text-white">
            <p className="text-sm font-semibold">SDG 4: Quality Education</p>
            <p className="mt-1 text-xs text-purple-100">
              Personalized learning for every student.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
