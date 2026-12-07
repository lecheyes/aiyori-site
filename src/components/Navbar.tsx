import { useState } from 'react'
import { Menu, X, Palette, Languages } from 'lucide-react'
import { useI18n, LANGS, LANG_LABEL, type Lang } from '../i18n'
import { THEMES, useTheme, type Theme } from '../hooks/useTheme'
import { GithubIcon } from './GithubIcon'
import { LINKS, asset } from '../lib/links'

const NAV = [
  { id: 'features', href: '#features' },
  { id: 'ecosystem', href: '#ecosystem' },
  { id: 'security', href: '#security' },
] as const

const selectCls =
  'h-8 rounded-sm2 border border-line bg-transparent pl-7 pr-1.5 text-xs text-text2 hover:text-text hover:border-accent transition-colors duration-200'
const linkCls = 'rounded-sm2 px-3 py-1.5 text-sm text-muted transition-colors duration-200 hover:text-text'

export function Navbar() {
  const { t, lang, setLang } = useI18n()
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)

  const controls = (
    <>
      <label className="relative">
        <Palette size={13} className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <select className={selectCls} aria-label={t('nav.theme')} value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
          {THEMES.map((x) => <option key={x} value={x}>{t(`themes.${x}`)}</option>)}
        </select>
      </label>
      <label className="relative">
        <Languages size={13} className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <select className={selectCls} aria-label={t('nav.language')} value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
          {LANGS.map((x) => <option key={x} value={x}>{LANG_LABEL[x]}</option>)}
        </select>
      </label>
      <a className="grid size-8 place-items-center rounded-sm2 text-text2 transition-colors duration-200 hover:text-text" href={LINKS.repo} target="_blank" rel="noreferrer" aria-label={t('nav.github')}>
        <GithubIcon size={18} />
      </a>
    </>
  )

  return (
    <header className="topbar fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto grid h-14 max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr]" aria-label="Principal">
        <a href="#top" className="flex items-center gap-2.5 font-semibold" aria-label={t('nav.home')}>
          <img src={asset('assets/aiyori-logo.png')} alt="" width={24} height={24} className="rounded-md" />
          <span>Aiyori</span>
        </a>
        <ul className="hidden items-center md:flex">
          {NAV.map((n) => <li key={n.id}><a href={n.href} className={linkCls}>{t(`nav.${n.id}`)}</a></li>)}
          <li><a href={LINKS.docs} target="_blank" rel="noreferrer" className={linkCls}>{t('nav.docs')}</a></li>
        </ul>
        <div className="hidden items-center justify-end gap-2 md:flex">{controls}</div>
        <button className="grid size-9 place-items-center rounded-sm2 text-text2 md:hidden" aria-expanded={open} aria-label={t('nav.menu')} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="mx-auto flex max-w-6xl flex-col gap-1 border-t border-line px-4 pb-4 pt-2 md:hidden">
          {NAV.map((n) => <a key={n.id} href={n.href} onClick={() => setOpen(false)} className="py-2 text-text2">{t(`nav.${n.id}`)}</a>)}
          <a href={LINKS.docs} target="_blank" rel="noreferrer" className="py-2 text-text2">{t('nav.docs')}</a>
          <div className="mt-2 flex items-center gap-2">{controls}</div>
        </div>
      )}
    </header>
  )
}
