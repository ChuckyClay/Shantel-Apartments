import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import AppShell from './layouts/AppShell'
import LoginPage from './pages/LoginPage'
import LandlordDashboard from './pages/LandlordDashboard'
import AddRoomsPage from './pages/AddRoomsPage'
import RoomsPage from './pages/RoomsPage'
import EditRoomPage from './pages/EditRoomPage'
import PaymentsPage from './pages/PaymentsPage'
import NoticesPage from './pages/NoticesPage'
import TenantsListPage from './pages/TenantsListPage'
import TenantMessagesPage from './pages/TenantMessagesPage'
import RegisterTenantPage from './pages/RegisterTenantPage'
import TenantPortalPage from './pages/TenantPortalPage'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          element={
            <ProtectedRoute allowedRoles={['landlord']}>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Navigate to="/landlord/dashboard" replace />} />
          <Route path="/landlord/dashboard" element={<LandlordDashboard />} />
          <Route path="/landlord/rooms/new" element={<AddRoomsPage />} />
          <Route path="/landlord/rooms" element={<RoomsPage />} />
          <Route path="/landlord/rooms/:id/edit" element={<EditRoomPage />} />
          <Route path="/landlord/payments" element={<PaymentsPage />} />
          <Route path="/landlord/notices" element={<NoticesPage />} />
          <Route path="/landlord/tenants" element={<TenantsListPage />} />
          <Route path="/landlord/tenants/:id/messages" element={<TenantMessagesPage />} />
          <Route path="/landlord/tenants/new" element={<RegisterTenantPage />} />
        </Route>
        <Route
          element={
            <ProtectedRoute allowedRoles={['tenant']}>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route path="/tenant/portal" element={<TenantPortalPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
