import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useI18n } from '../hooks/useI18n'

export default function Dashboard() {
  const { currentUser } = useAuth()
  const { t } = useI18n()
  const getClassName = ({ isActive }) => (isActive ? 'dashLink dashLink--active' : 'dashLink')

  return (
    <main className="container routePage">
      <section className="panel dashHeader">
        <h1 className="pageTitle">{t.dashboard}</h1>
        <p className="muted">
          {currentUser?.name} ({currentUser?.role})
        </p>
        <div className="dashNav">
          <NavLink to="stats" className={getClassName}>{t.statsTab}</NavLink>
          {currentUser?.role === 'admin' && (
            <NavLink to="manage" className={getClassName}>{t.manageTab}</NavLink>
          )}
        </div>
      </section>
      <Outlet />
    </main>
  )
}
