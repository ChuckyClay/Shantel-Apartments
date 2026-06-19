import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const storageKey = 'rental-management-session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = window.localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : null
  })

  const login = ({ email, role, name }) => {
    const nextUser = { email, role, name }
    setUser(nextUser)
    window.localStorage.setItem(storageKey, JSON.stringify(nextUser))
  }

  const logout = () => {
    setUser(null)
    window.localStorage.removeItem(storageKey)
  }

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, logout }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
