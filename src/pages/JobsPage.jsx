import { useMemo, useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Modal from '../components/Modal'
import Table from '../components/Table'
import { useApp } from '../hooks/useApp'

export default function JobsPage() {
  const { user, jobs, appliedJobs, applyForJob, postJob } = useApp()
  const [search, setSearch] = useState('')
  const [locationFilter, setLocationFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ title: '', location: '', pay: '', distance: '', type: '' })

  const locations = useMemo(
    () => ['all', ...new Set(jobs.map((job) => job.location.toLowerCase()))],
    [jobs],
  )

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = `${job.title} ${job.type}`.toLowerCase().includes(search.toLowerCase())
      const matchesLocation = locationFilter === 'all' || job.location.toLowerCase() === locationFilter
      return matchesSearch && matchesLocation
    })
  }, [jobs, search, locationFilter])

  const handleApply = (job) => {
    applyForJob(job)
    alert('Applied Successfully')
  }

  const handlePostJob = (event) => {
    event.preventDefault()
    postJob({
      title: form.title,
      location: form.location,
      pay: Number(form.pay),
      distance: form.distance,
      type: form.type,
    })
    setModalOpen(false)
    setForm({ title: '', location: '', pay: '', distance: '', type: '' })
  }

  const columns = [
    { key: 'title', header: 'Title' },
    { key: 'location', header: 'Location' },
    { key: 'pay', header: 'Pay', render: (row) => `Rs ${row.pay}/day` },
    { key: 'distance', header: 'Distance' },
    {
      key: 'actions',
      header: 'Action',
      render: (row) => {
        if (user.role !== 'worker') {
          return <span className="text-xs font-semibold text-slate-500">Farmer view</span>
        }

        const isApplied = appliedJobs.includes(row.id)
        return (
          <Button variant={isApplied ? 'ghost' : 'primary'} onClick={() => handleApply(row)} disabled={isApplied}>
            {isApplied ? 'Applied' : 'Apply'}
          </Button>
        )
      },
    },
  ]

  return (
    <div className="space-y-5">
      <Card>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              placeholder="Search by title or type"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              value={locationFilter}
              onChange={(event) => setLocationFilter(event.target.value)}
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location === 'all' ? 'All Locations' : location}
                </option>
              ))}
            </select>
          </div>

          {user.role === 'farmer' && (
            <Button variant="secondary" onClick={() => setModalOpen(true)}>
              Post Job
            </Button>
          )}
        </div>
      </Card>

      <Card className="hidden lg:block">
        <Table columns={columns} data={filteredJobs} emptyText="No jobs match your filter." />
      </Card>

      <div className="grid gap-4 lg:hidden">
        {filteredJobs.map((job) => {
          const isApplied = appliedJobs.includes(job.id)
          return (
            <Card key={job.id}>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-slate-800">{job.title}</h3>
                <p className="text-sm text-slate-500">
                  {job.location} | {job.distance}
                </p>
                <p className="text-sm font-semibold text-secondary">Rs {job.pay}/day</p>
                {user.role === 'worker' && (
                  <Button onClick={() => handleApply(job)} disabled={isApplied} className="w-full">
                    {isApplied ? 'Applied' : 'Apply'}
                  </Button>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      <Modal open={modalOpen} title="Post New Job" onClose={() => setModalOpen(false)}>
        <form className="space-y-3" onSubmit={handlePostJob}>
          {['title', 'type', 'location', 'distance', 'pay'].map((field) => (
            <input
              key={field}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary"
              placeholder={field[0].toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={(event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))}
              required
            />
          ))}
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Post</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
