import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { translations, type Locale, type Translation } from './translations'

type LanguageContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Translation
}

const STORAGE_KEY = 'portfolio_locale'

const localeToPath: Record<Locale, string> = {
  'pt-BR': 'pt-br',
  en: 'en',
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getPathLocale(pathname: string): Locale | null {
  const segment = pathname.split('/').filter(Boolean)[0]?.toLowerCase()
  if (segment === 'pt-br') return 'pt-BR'
  if (segment === 'en') return 'en'
  return null
}

function getStoredLocale(): Locale | null {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === 'pt-BR' || stored === 'en' ? stored : null
}

function getBrowserLocale(): Locale {
  const preferred = navigator.languages?.[0] || navigator.language
  return preferred?.toLowerCase().startsWith('pt') ? 'pt-BR' : 'en'
}

function getInitialLocale(): Locale {
  return getPathLocale(window.location.pathname) || getStoredLocale() || getBrowserLocale()
}

function syncPath(locale: Locale) {
  const next = `/${localeToPath[locale]}${window.location.search}${window.location.hash}`
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
    window.history.replaceState({}, '', next)
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setCurrentLocale] = useState<Locale>(() => getInitialLocale())

  useEffect(() => {
    const pathLocale = getPathLocale(window.location.pathname)
    if (!pathLocale) {
      syncPath(locale)
      return
    }
    if (pathLocale !== locale) setCurrentLocale(pathLocale)
    localStorage.setItem(STORAGE_KEY, pathLocale)
  }, [locale])

  useEffect(() => {
    const onPop = () => {
      const pathLocale = getPathLocale(window.location.pathname)
      if (pathLocale) setCurrentLocale(pathLocale)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const content = translations[locale]
    document.documentElement.lang = locale
    document.title = content.meta.title
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = content.meta.description
    syncPath(locale)
    localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return
      localStorage.setItem(STORAGE_KEY, next)
      setCurrentLocale(next)
      window.history.pushState({}, '', `/${localeToPath[next]}${window.location.search}${window.location.hash}`)
    },
    [locale],
  )

  const value = useMemo(
    () => ({ locale, setLocale, t: translations[locale] }),
    [locale, setLocale],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
