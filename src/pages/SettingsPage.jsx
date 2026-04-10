import Button from '../components/Button'
import Card from '../components/Card'
import { useApp } from '../hooks/useApp'

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-3">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <button
        type="button"
        onClick={onChange}
        className={`relative h-6 w-12 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-slate-300'}`}
      >
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${checked ? 'right-1' : 'left-1'}`} />
      </button>
    </label>
  )
}

export default function SettingsPage() {
  const { user, settings, updateSetting, logout } = useApp()

  return (
    <div className="space-y-4">
      <Card>
        <h3 className="text-xl font-semibold text-slate-800">Profile Summary</h3>
        <p className="mt-1 text-sm text-slate-500">{user.name} | {user.phone} | {user.location}</p>
      </Card>

      <Card className="space-y-3">
        <h3 className="text-lg font-semibold text-slate-800">Preferences</h3>
        <Toggle
          label="Email Alerts"
          checked={settings.emailAlerts}
          onChange={() => updateSetting('emailAlerts', !settings.emailAlerts)}
        />
        <Toggle
          label="SMS Alerts"
          checked={settings.smsAlerts}
          onChange={() => updateSetting('smsAlerts', !settings.smsAlerts)}
        />
        <Toggle
          label="Nearby Jobs Only"
          checked={settings.nearbyOnly}
          onChange={() => updateSetting('nearbyOnly', !settings.nearbyOnly)}
        />
      </Card>

      <Card>
        <Button variant="secondary" onClick={logout}>
          Logout (Clear Local Storage)
        </Button>
      </Card>
    </div>
  )
}
