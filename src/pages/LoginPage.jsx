import { Tractor } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import { useApp } from '../hooks/useApp'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [form, setForm] = useState({ phone: '', otp: '', role: 'worker' })
  const [error, setError] = useState('')

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const result = login(form)

    if (!result.success) {
      setError(result.message)
      return
    }

    navigate('/dashboard')
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-100 p-4">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-4 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />

      <Card className="relative z-10 w-full max-w-lg p-8">
        <div className="mb-8 flex items-center gap-4">
          <div className="rounded-2xl bg-primary p-3 text-white">
            <Tractor size={26} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Sheti Setu</h1>
            <p className="text-sm text-slate-500">Connecting Farmers and Workers</p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Mobile Number</label>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-primary"
              placeholder="Enter mobile number"
              name="phone"
              value={form.phone}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">OTP (Demo: 1234)</label>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-primary"
              placeholder="Enter OTP"
              name="otp"
              value={form.otp}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Select Role</label>
            <select
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-primary"
              name="role"
              value={form.role}
              onChange={onChange}
            >
              <option value="worker">Worker</option>
              <option value="farmer">Farmer</option>
            </select>
          </div>

          {error && <p className="text-sm font-medium text-red-600">{error}</p>}

          <Button className="w-full" type="submit">
            Login
          </Button>
        </form>
      </Card>
    </div>
  )
}
