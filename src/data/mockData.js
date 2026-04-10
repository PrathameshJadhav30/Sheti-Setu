export const initialJobs = [
  { id: 1, title: 'Harvesting Crew', location: 'Sangli', pay: 500, distance: '4 km', type: 'Harvesting' },
  { id: 2, title: 'Tractor Driving', location: 'Satara', pay: 700, distance: '9 km', type: 'Driving' },
  { id: 3, title: 'Irrigation Support', location: 'Kolhapur', pay: 450, distance: '6 km', type: 'Irrigation' },
  { id: 4, title: 'Fertilizer Spraying', location: 'Sangli', pay: 550, distance: '11 km', type: 'Spraying' },
  { id: 5, title: 'Sugarcane Loading', location: 'Karad', pay: 650, distance: '7 km', type: 'Loading' },
]

export const workers = [
  { id: 1, name: 'Ramesh Jadhav', skills: ['Harvesting', 'Irrigation'], rating: 4.7, location: 'Sangli' },
  { id: 2, name: 'Suresh Mane', skills: ['Tractor Driving', 'Loading'], rating: 4.5, location: 'Satara' },
  { id: 3, name: 'Vikas Patil', skills: ['Spraying', 'Harvesting'], rating: 4.8, location: 'Kolhapur' },
  { id: 4, name: 'Ganesh Kamble', skills: ['Irrigation', 'Soil Prep'], rating: 4.2, location: 'Karad' },
]

export const initialNotifications = [
  { id: 1, title: 'Job Applied', message: 'A worker has applied for Harvesting Crew.', time: '2h ago', type: 'info' },
  { id: 2, title: 'Job Completed', message: 'Tractor Driving task marked completed.', time: '1d ago', type: 'success' },
]

export const initialUser = {
  name: 'Patil',
  phone: '9999999999',
  role: 'farmer',
  skills: 'Harvest planning, irrigation, crop monitoring',
  location: 'Sangli',
}
