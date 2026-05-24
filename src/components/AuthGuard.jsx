import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const PUBLIC_PATHS = ['/login', '/register']

export default function AuthGuard({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  // Егер пайдаланушы кірмеген болса және бет public емес болса — login-ге redirect
  if (!isAuthenticated && !PUBLIC_PATHS.includes(location.pathname)) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}
