import { Bell, BriefcaseBusiness, Gauge, Settings, User, Users, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useApp } from '../hooks/useApp'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: Gauge, roles: ['farmer', 'worker'] },
  { to: '/jobs', label: 'Jobs', icon: BriefcaseBusiness, roles: ['farmer', 'worker'] },
  { to: '/workers', label: 'Workers', icon: Users, roles: ['farmer'] },
  { to: '/profile', label: 'Profile', icon: User, roles: ['farmer', 'worker'] },
  { to: '/notifications', label: 'Notifications', icon: Bell, roles: ['farmer', 'worker'] },
  { to: '/settings', label: 'Settings', icon: Settings, roles: ['farmer', 'worker'] },
]

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { user } = useApp()

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside
        className={`fixed z-40 h-screen w-72 bg-primary text-white transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/20 px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold">Sheti Setu</h1>
            <p className="text-xs text-emerald-100">Farm Workforce Network</p>
          </div>
          <button className="rounded-lg p-2 hover:bg-white/10 lg:hidden" onClick={() => setMobileOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="space-y-1 p-4">
          {navItems
            .filter((item) => item.roles.includes(user.role))
            .map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive ? 'bg-white/20' : 'hover:bg-white/10'
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              )
            })}
        </nav>
      </aside>
    </>
  )
}
