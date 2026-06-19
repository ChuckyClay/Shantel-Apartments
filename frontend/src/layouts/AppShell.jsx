import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const landlordLinks = [
  { to: '/landlord/dashboard', label: 'Landlord Dashboard' },
  { to: '/landlord/rooms', label: 'Rooms' },
  { to: '/landlord/rooms/new', label: 'Add Rooms' },
  { to: '/landlord/tenants', label: 'Tenants' },
  { to: '/landlord/payments', label: 'Payments' },
  { to: '/landlord/notices', label: 'Notices' },
  { to: '/landlord/tenants/new', label: 'Register Tenant' },
  { to: '/landlord/assign-room', label: 'Assign Room' },
]

const tenantLinks = [{ to: '/tenant/portal', label: 'Tenant Dashboard' }]

function AppShell() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const links = user?.role === 'tenant' ? tenantLinks : landlordLinks

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-transparent">
      <header className="border-b border-slate-200/80 bg-white/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6">
          <div>
            <h1 className="display-font text-2xl text-slateInk">Shantel Apartments</h1>
            <p className="text-sm text-slate-500">Rental management system</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              {user?.role ?? 'Guest'}: {user?.email ?? 'Not signed in'}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full bg-slateInk px-4 py-2 text-sm font-bold text-white"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 md:grid-cols-[260px_1fr] md:px-6">
        <aside className="rounded-2xl bg-white p-3 shadow-card">
          <p className="px-2 pb-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Workspace</p>
          <nav className="space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive ? 'bg-slateInk text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppShell
