import { NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../context/theme-context'
import { useAuth } from '../hooks/useAuth'
import { useI18n } from '../hooks/useI18n'
import { useCart } from '../hooks/useCart'

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { currentUser, isAuthenticated, logout } = useAuth()
  const { t, lang, setLang } = useI18n()
  const { cartCount } = useCart()

  const getClassName = ({ isActive }) =>
    isActive ? 'navLink navLink--active' : 'navLink'

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="container navbarInner">
        <NavLink to="/" className={getClassName} end>{t.home}</NavLink>
        <NavLink to="/products" className={getClassName}>{t.products}</NavLink>
        <NavLink to="/about" className={getClassName}>{t.about}</NavLink>
        <NavLink to="/contact" className={getClassName}>{t.contact}</NavLink>
        <NavLink to="/dashboard/stats" className={getClassName}>{t.dashboard}</NavLink>

        <div className="authControls">
          {/* Cart icon */}
          <NavLink to="/cart" className={({ isActive }) => `navLink cartNavLink ${isActive ? 'navLink--active' : ''}`} aria-label={t.cart}>
            <span className="cartIcon" aria-hidden="true">🛒</span>
            {cartCount > 0 && <span className="cartBadge">{cartCount}</span>}
          </NavLink>

          {/* Language switcher */}
          <div className="langSwitcher">
            {['en', 'ru', 'kz'].map((l) => (
              <button
                key={l}
                className={`langBtn ${lang === l ? 'langBtn--active' : ''}`}
                onClick={() => setLang(l)}
                type="button"
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          {isAuthenticated ? (
            <>
              <span className="authBadge">
                {currentUser.name} ({currentUser.role})
              </span>
              <button className="btn" type="button" onClick={logout}>
                {t.logout}
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={getClassName}>{t.login}</NavLink>
              <NavLink to="/register" className={getClassName}>{t.register}</NavLink>
            </>
          )}

          <button className="themeBtn" type="button" onClick={toggleTheme}>
            {t.theme}: {theme === 'dark' ? t.dark : t.light}
          </button>
        </div>
      </div>
    </nav>
  )
}
