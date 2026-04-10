import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import { useApp } from '../hooks/useApp'

export default function ProfilePage() {
  const { user, updateProfile } = useApp()
  const [form, setForm] = useState(user)
  const [saved, setSaved] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Card>
      <h3 className="text-xl font-semibold text-slate-800">Profile Details</h3>
      <p className="mb-5 mt-1 text-sm text-slate-500">Edit your details locally in this frontend demo.</p>

      <form className="grid gap-3 md:grid-cols-2" onSubmit={handleSubmit}>
        {[
          ['name', 'Name'],
          ['phone', 'Phone'],
          ['role', 'Role'],
          ['location', 'Location'],
          ['skills', 'Skills'],
        ].map(([key, label]) => (
          <div key={key} className={key === 'skills' ? 'md:col-span-2' : ''}>
            <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              value={form[key]}
              onChange={(event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))}
            />
          </div>
        ))}

        <div className="md:col-span-2">
          <Button type="submit">Save Profile</Button>
          {saved && <span className="ml-3 text-sm font-medium text-emerald-600">Saved locally</span>}
        </div>
      </form>
    </Card>
  )
}
