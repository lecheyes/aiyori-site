import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import ptBR from './pt-BR.json'
import en from './en.json'
import es from './es.json'
import ja from './ja.json'

export const LANGS = ['pt-BR', 'en', 'es', 'ja'] as const
export type Lang = (typeof LANGS)[number]
export const LANG_LABEL: Record<Lang, string> = { 'pt-BR': 'Português (Brasil)', en: 'English', es: 'Español', ja: '日本語' }
const dicts: Record<Lang, unknown> = { 'pt-BR': ptBR, en, es, ja }
const KEY = 'aiyori-lang'

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY) as Lang | null
    if (saved && LANGS.includes(saved)) return saved
  } catch { /* storage indisponível */ }
  const nav = (navigator.language || 'en').toLowerCase()
  if (nav.startsWith('pt')) return 'pt-BR'
  if (nav.startsWith('es')) return 'es'
  if (nav.startsWith('ja')) return 'ja'
  return 'en'
}

function lookup(dict: unknown, path: string): string {
  let cur: unknown = dict
  for (const part of path.split('.')) {
    if (cur && typeof cur === 'object') cur = (cur as Record<string, unknown>)[part]
    else return path
  }
  return typeof cur === 'string' ? cur : path
}

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string }
const I18nContext = createContext<Ctx | null>(null)

export function I18nProvider({ children, meta = 'meta' }: { children: ReactNode; meta?: string }) {
  const [lang, setLangState] = useState<Lang>(detectLang)
  const t = useCallback((key: string) => lookup(dicts[lang], key), [lang])
  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch { /* ignora */ }
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = lookup(dicts[lang], `${meta}.title`)
    document.querySelector('meta[name="description"]')?.setAttribute('content', lookup(dicts[lang], `${meta}.description`))
  }, [lang, meta])
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): Ctx {
  const c = useContext(I18nContext)
  if (!c) throw new Error('useI18n fora do I18nProvider')
  return c
}
