import { useState } from 'react'
import Sidebar from './Sidebar'
import { IconMenu, IconUser } from './Icons'
import { getStudent } from '../utils/storage'

export default function Layout({ title, subtitle, children, actions }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const student = getStudent()
  const displayName = student.name?.trim() || 'Student'

  return (
    <div className="min-h-screen bg-[#faf8ff] lg:flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-purple-100/80 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg p-2 text-gray-600 hover:bg-purple-50 hover:text-purple-700 lg:hidden"
                aria-label="Open menu"
              >
                <IconMenu />
              </button>
              <div>
                {title && (
                  <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">{title}</h1>
                )}
                {subtitle && <p className="mt-0.5 text-sm text-gray-500">{subtitle}</p>}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {actions}
              <div className="hidden items-center gap-3 rounded-full border border-purple-100 bg-purple-50/60 py-1.5 pl-1.5 pr-4 sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-white">
                  <IconUser width={16} height={16} />
                </div>
                <div className="leading-tight">
                  <p className="text-xs text-gray-500">Welcome back</p>
                  <p className="text-sm font-semibold text-gray-800">{displayName}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>

        <footer className="border-t border-purple-100 px-4 py-4 text-center text-xs text-gray-500 sm:px-6 lg:px-8">
          LearnMate AI &middot; Personalized Learning and Assessment Platform &middot; Built for SDG 4 Quality Education
        </footer>
      </div>
    </div>
  )
}
