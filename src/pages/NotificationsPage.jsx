import Card from '../components/Card'
import { useApp } from '../hooks/useApp'

const typeColors = {
  info: 'bg-sky-50 text-sky-700',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
}

export default function NotificationsPage() {
  const { notifications } = useApp()

  return (
    <Card>
      <h3 className="mb-4 text-xl font-semibold text-slate-800">Notifications</h3>
      <div className="space-y-3">
        {notifications.map((item) => (
          <div key={item.id} className="rounded-xl border border-slate-100 p-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-slate-800">{item.title}</p>
              <span className={`rounded-full px-2 py-1 text-xs font-semibold ${typeColors[item.type] || typeColors.info}`}>
                {item.type}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">{item.message}</p>
            <p className="mt-1 text-xs text-slate-400">{item.time}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
