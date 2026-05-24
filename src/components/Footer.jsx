import { useContext } from 'react'
import { ThemeContext } from '../context/theme-context'
import { useI18n } from '../hooks/useI18n'

export default function Footer() {
  const { theme } = useContext(ThemeContext)
  const { t } = useI18n()
  const year = new Date().getFullYear()
  const themeLabel = theme === 'dark' ? t.dark : t.light
  return (
    <footer className="footer">
      <div className="container footerInner">
        <p className="footerText">
          © {year} Hoodie Haven | {t.currentTheme}: {themeLabel}
        </p>
      </div>
    </footer>
  )
}
