import { useCallback, useEffect, useState } from 'react'

export const THEMES = ['aiyori', 'dark', 'light'] as const
export type Theme = (typeof THEMES)[number]
const KEY = 'aiyori-theme'

function current(): Theme {
  const v = document.documentElement.getAttribute('data-theme') as Theme | null
  return v && THEMES.includes(v) ? v : 'aiyori'
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(current)
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme) }, [theme])
  const setTheme = useCallback((t: Theme) => {
    setThemeState(t)
    try { localStorage.setItem(KEY, t) } catch { /* ignora */ }
  }, [])
  return { theme, setTheme }
}
