import { createContext, useContext, useMemo } from 'react'
import { initialJobs, initialNotifications, initialUser, workers } from '../data/mockData'
import { useLocalStorage } from './useLocalStorage'

const AppContext = createContext(null)

const storageKeys = [
  'shetisetu_login',
  'shetisetu_user',
  'shetisetu_jobs',
  'shetisetu_applied_jobs',
  'shetisetu_notifications',
  'shetisetu_settings',
]

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage('shetisetu_login', false)
  const [user, setUser] = useLocalStorage('shetisetu_user', initialUser)
  const [jobs, setJobs] = useLocalStorage('shetisetu_jobs', initialJobs)
  const [appliedJobs, setAppliedJobs] = useLocalStorage('shetisetu_applied_jobs', [])
  const [notifications, setNotifications] = useLocalStorage('shetisetu_notifications', initialNotifications)
  const [settings, setSettings] = useLocalStorage('shetisetu_settings', {
    emailAlerts: true,
    smsAlerts: true,
    nearbyOnly: false,
  })

  const login = ({ phone, otp, role }) => {
    if (otp !== '1234') {
      return { success: false, message: 'Invalid OTP. Use 1234 for demo login.' }
    }

    setUser((prev) => ({ ...prev, phone, role }))
    setIsLoggedIn(true)
    setNotifications((prev) => [
      {
        id: Date.now(),
        title: 'Login Successful',
        message: `Welcome to Sheti Setu, ${role}!`,
        time: 'Just now',
        type: 'success',
      },
      ...prev,
    ])

    return { success: true }
  }

  const applyForJob = (job) => {
    if (user.role !== 'worker') {
      return
    }

    if (appliedJobs.includes(job.id)) {
      return
    }

    setAppliedJobs((prev) => [...prev, job.id])
    setNotifications((prev) => [
      {
        id: Date.now(),
        title: 'Job Applied',
        message: `You applied for ${job.title} at ${job.location}.`,
        time: 'Just now',
        type: 'info',
      },
      ...prev,
    ])
  }

  const postJob = (jobPayload) => {
    if (user.role !== 'farmer') {
      return
    }

    const newJob = {
      id: Date.now(),
      ...jobPayload,
    }

    setJobs((prev) => [newJob, ...prev])
    setNotifications((prev) => [
      {
        id: Date.now() + 1,
        title: 'Job Posted',
        message: `${newJob.title} was posted successfully.`,
        time: 'Just now',
        type: 'success',
      },
      ...prev,
    ])
  }

  const updateProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const logout = () => {
    storageKeys.forEach((key) => window.localStorage.removeItem(key))
    setIsLoggedIn(false)
    setUser(initialUser)
    setJobs(initialJobs)
    setAppliedJobs([])
    setNotifications(initialNotifications)
    setSettings({
      emailAlerts: true,
      smsAlerts: true,
      nearbyOnly: false,
    })
  }

  const value = useMemo(
    () => ({
      isLoggedIn,
      user,
      jobs,
      workers,
      appliedJobs,
      notifications,
      settings,
      login,
      logout,
      applyForJob,
      postJob,
      updateProfile,
      updateSetting,
    }),
    [isLoggedIn, user, jobs, appliedJobs, notifications, settings],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used inside AppProvider')
  }
  return context
}
