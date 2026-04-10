import { motion } from 'framer-motion'
import { IndianRupee, UserCheck, WalletCards } from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import Card from '../components/Card'
import { useApp } from '../hooks/useApp'

const earningsTrend = [
  { day: 'Mon', amount: 1200 },
  { day: 'Tue', amount: 1900 },
  { day: 'Wed', amount: 1400 },
  { day: 'Thu', amount: 2200 },
  { day: 'Fri', amount: 2400 },
  { day: 'Sat', amount: 2100 },
]

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <Card className="relative overflow-hidden">
      <div className={`absolute -right-4 -top-6 h-16 w-16 rounded-full ${color} opacity-20`} />
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-800">{value}</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3 text-primary">
          <Icon size={22} />
        </div>
      </div>
    </Card>
  )
}

export default function DashboardPage() {
  const { user, jobs, workers, notifications } = useApp()

  const totalEarnings = jobs.reduce((sum, job) => sum + job.pay, 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Welcome, {user.name}!</h2>
        <p className="text-sm text-slate-500">Track jobs, workers, and activity from one dashboard.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total Jobs Posted" value={jobs.length} icon={WalletCards} color="bg-primary" />
        <StatCard title="Active Workers" value={workers.length} icon={UserCheck} color="bg-secondary" />
        <StatCard title="Earnings (INR)" value={`Rs ${totalEarnings}`} icon={IndianRupee} color="bg-emerald-500" />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800">Weekly Earning Trend</h3>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">Updated live</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={earningsTrend}>
                <defs>
                  <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2E7D32" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#2E7D32" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="amount" stroke="#2E7D32" fill="url(#earningsGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Recent Activity</h3>
          <div className="space-y-3">
            {notifications.slice(0, 4).map((item) => (
              <div key={item.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                <p className="text-sm text-slate-500">{item.message}</p>
                <p className="mt-1 text-xs text-slate-400">{item.time}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  )
}
