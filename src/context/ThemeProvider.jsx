import { useEffect, useState } from 'react'
import { ThemeContext } from './theme-context'
import { useLocalStorage } from '../hooks/useLocalStorage'

const THEMES = ['light', 'dark']

export function ThemeProvider({ children }) {
  const [storedTheme, setStoredTheme] = useLocalStorage('theme', 'light')
  const [theme, setTheme] = useState(THEMES.includes(storedTheme) ? storedTheme : 'light')

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  useEffect(() => {
    setStoredTheme(theme)
    document.body.classList.remove('light', 'dark')
    document.body.classList.add(theme)
  }, [theme, setStoredTheme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}