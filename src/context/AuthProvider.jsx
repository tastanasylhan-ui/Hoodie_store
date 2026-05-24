import { useMemo, useState } from 'react'
import { AuthContext } from './auth-context'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage('users', [])
  const [storedUser, setStoredUser] = useLocalStorage('currentUser', null)
  const [currentUser, setCurrentUser] = useState(storedUser)

  const register = ({ name, email, password, role }) => {
    const cleanEmail = email.trim().toLowerCase()
    const userExists = users.some((user) => user.email === cleanEmail)

    if (userExists) {
      return { ok: false, error: 'User with this email already exists.' }
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password,
      role: role === 'admin' ? 'admin' : 'user',
    }

    const nextUsers = [...users, newUser]
    setUsers(nextUsers)
    const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    setCurrentUser(sessionUser)
    setStoredUser(sessionUser)
    return { ok: true }
  }

  const login = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase()
    const found = users.find((user) => user.email === cleanEmail && user.password === password)

    if (!found) {
      return { ok: false, error: 'Invalid email or password.' }
    }

    const sessionUser = { id: found.id, name: found.name, email: found.email, role: found.role }
    setCurrentUser(sessionUser)
    setStoredUser(sessionUser)
    return { ok: true }
  }

  const logout = () => {
    setCurrentUser(null)
    setStoredUser(null)
  }

  const value = useMemo(
    () => ({
      users,
      currentUser,
      isAuthenticated: Boolean(currentUser),
      register,
      login,
      logout,
    }),
    [users, currentUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
