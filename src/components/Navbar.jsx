import { Bell, Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useApp } from '../hooks/useApp'

const titleMap = {
  '/dashboard': 'Dashboard',
  '/jobs': 'Jobs',
  '/workers': 'Workers',
  '/profile': 'Profile',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
}

export default function Navbar({ onMenuClick }) {
  const { user, notifications } = useApp()
  const location = useLocation()
  const pageTitle = titleMap[location.pathname] ?? 'Sheti Setu'

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-3">
        <button className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={onMenuClick}>
          <Menu size={18} />
        </button>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Sheti Setu</p>
          <h2 className="text-lg font-semibold text-slate-800">{pageTitle}</h2>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute -right-1 -top-1 rounded-full bg-secondary px-1.5 text-[10px] font-semibold text-white">
            {notifications.length}
          </span>
        </button>
        <div className="rounded-xl bg-slate-100 px-3 py-2 text-right">
          <p className="text-sm font-semibold text-slate-800">{user.name}</p>
          <p className="text-xs capitalize text-slate-500">{user.role}</p>
        </div>
      </div>
    </header>
  )
}
