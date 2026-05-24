import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children, requireRole }) {
  const { isAuthenticated, currentUser } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (requireRole && currentUser?.role !== requireRole) {
    return (
      <main className="container routePage">
        <section className="panel">
          <h1 className="pageTitle">Access denied</h1>
          <p className="muted">Only {requireRole} can open this page.</p>
        </section>
      </main>
    )
  }

  return children
}
