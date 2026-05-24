import { useMemo } from 'react'
import { I18nContext } from './i18n-context'
import { translations } from '../i18n/translations'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function I18nProvider({ children }) {
  const [lang, setLang] = useLocalStorage('lang', 'en')

  const t = useMemo(() => translations[lang] || translations.en, [lang])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
