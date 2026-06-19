export const dashboardStats = {
  totalUnits: 40,
  occupied: 35,
  vacant: 5,
  expectedRent: 280000,
  collectedRent: 250000,
  outstandingRent: 30000,
}

export const rooms = [
  { id: 1, unit: 'A-01', rent: 7000, status: 'Occupied', tenant: 'Brian Otieno', paymentStatus: 'Paid', dueAmount: 0 },
  { id: 2, unit: 'A-02', rent: 7000, status: 'Vacant', tenant: '-', paymentStatus: 'N/A', dueAmount: 0 },
  { id: 3, unit: 'A-03', rent: 7500, status: 'Occupied', tenant: 'Janet Wanjiru', paymentStatus: 'Due', dueAmount: 1500 },
  { id: 4, unit: 'B-01', rent: 8000, status: 'Reserved', tenant: 'Pending Move-In', paymentStatus: 'N/A', dueAmount: 0 },
  { id: 5, unit: 'B-02', rent: 8000, status: 'Occupied', tenant: 'David Mwangi', paymentStatus: 'Paid', dueAmount: 0 },
]

export const paymentTracker = [
  { id: 1, unit: 'A-01', tenant: 'Brian Otieno', rent: 7000, paid: 7000, balance: 0, status: 'Paid', dueDays: 0 },
  { id: 2, unit: 'A-03', tenant: 'Janet Wanjiru', rent: 7500, paid: 6000, balance: 1500, status: 'Due', dueDays: 5 },
  { id: 3, unit: 'B-02', tenant: 'David Mwangi', rent: 8000, paid: 8000, balance: 0, status: 'Paid', dueDays: 0 },
  { id: 4, unit: 'C-01', tenant: 'Hassan Ali', rent: 6500, paid: 4000, balance: 2500, status: 'Due', dueDays: 12 },
]

export const notices = [
  { id: 1, title: 'Water line maintenance', audience: 'All tenants', status: 'Scheduled', date: '2026-06-21' },
  { id: 2, title: 'Rent reminder', audience: 'Tenants with balance', status: 'Sent', date: '2026-06-05' },
]

export const tenants = [
  { id: 1, name: 'Brian Otieno', phone: '+254712345678', email: 'brian@example.com', nationalId: '12345678' },
  { id: 2, name: 'Janet Wanjiru', phone: '+254700111222', email: 'janet@example.com', nationalId: '87654321' },
]

export const tenantProfile = {
  name: 'Brian Otieno',
  phone: '+254 712 345 678',
  room: 'A-01',
  monthlyRent: 7000,
  balance: 1500,
  lease: '01 Jan 2026 - 31 Dec 2026',
}

export const paymentHistory = [
  { id: 1, date: '2026-05-05', amount: 7000, method: 'M-Pesa', code: 'SCX123ABC' },
  { id: 2, date: '2026-04-05', amount: 7000, method: 'M-Pesa', code: 'SCX876QWE' },
  { id: 3, date: '2026-03-06', amount: 5500, method: 'Cash', code: 'RCPT-7781' },
]
