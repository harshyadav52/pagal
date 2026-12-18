import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

const readTheme = () =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

/**
 * Light / dark theme. The initial value is set by the inline script in index.html
 * (saved choice, else the OS preference); this hook just toggles + persists it.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* storage unavailable (private mode) — theme just won't persist */
    }
  }, [theme])

  const toggle = useCallback(() => {
    const root = document.documentElement
    root.classList.add('theme-transition')
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
    setTimeout(() => root.classList.remove('theme-transition'), 350)
  }, [])

  return { theme, toggle }
}
