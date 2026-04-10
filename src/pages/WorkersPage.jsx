import { Star } from 'lucide-react'
import Card from '../components/Card'
import { useApp } from '../hooks/useApp'

export default function WorkersPage() {
  const { user, workers } = useApp()

  if (user.role !== 'farmer') {
    return (
      <Card>
        <h3 className="text-lg font-semibold text-slate-800">Workers View Restricted</h3>
        <p className="mt-1 text-sm text-slate-500">Only farmers can browse worker profiles in this demo.</p>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {workers.map((worker) => (
        <Card key={worker.id} className="transition-transform duration-200 hover:-translate-y-1">
          <h3 className="text-lg font-semibold text-slate-800">{worker.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{worker.location}</p>

          <div className="mt-3 flex flex-wrap gap-2">
            {worker.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-amber-500">
            <Star size={16} fill="currentColor" />
            {worker.rating}
          </div>
        </Card>
      ))}
    </div>
  )
}
