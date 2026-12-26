import { useState } from 'react'
import { Menu, X, Languages } from 'lucide-react'
import { useI18n, LANGS, LANG_LABEL, type Lang } from '../i18n'
import { GithubIcon } from './GithubIcon'
import { LINKS, asset } from '../lib/links'
import { tabFromHash, type Tab } from '../lib/showcase'

const NAV = [
  { id: 'features', href: '#features' },
  { id: 'cinema', href: '#cinema' },
  { id: 'remote', href: '#remote' },
  { id: 'download', href: '#download' },
] as const

const linkCls = 'rounded-sm2 px-3 py-1.5 text-sm text-muted transition-colors duration-200 hover:text-text'

export function Navbar({ onTab }: { onTab: (t: Tab) => void }) {
  const { t, lang, setLang } = useI18n()
  const [open, setOpen] = useState(false)

  // Clicar de novo na mesma âncora não dispara hashchange, então a aba é aplicada no clique.
  const go = (href: string) => {
    const tab = tabFromHash(href)
    if (tab) onTab(tab)
    setOpen(false)
  }

  const controls = (
    <>
      <label className="relative">
        <Languages size={13} className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <select className="select" aria-label={t('nav.language')} value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
          {LANGS.map((x) => <option key={x} value={x}>{LANG_LABEL[x]}</option>)}
        </select>
      </label>
      <a className="btn btn-ghost btn-sm" href={LINKS.repo} target="_blank" rel="noreferrer">
        <GithubIcon size={15} /> GitHub
      </a>
    </>
  )

  return (
    <header className="topbar fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6" aria-label={t('nav.label')}>
        <a href="#top" className="flex items-center gap-2.5 font-semibold" aria-label={t('nav.home')}>
          <img src={asset('assets/aiyori-logo.png')} alt="" width={24} height={24} className="rounded-md" />
          <span>Aiyori Hub</span>
        </a>
        <ul className="hidden items-center md:flex">
          {NAV.map((n) => <li key={n.id}><a href={n.href} onClick={() => go(n.href)} className={linkCls}>{t(`nav.${n.id}`)}</a></li>)}
        </ul>
        <div className="hidden items-center gap-2 md:flex">{controls}</div>
        <button type="button" className="grid size-10 place-items-center rounded-sm2 text-text2 md:hidden" aria-expanded={open} aria-label={t('nav.menu')} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 border-t border-line bg-bg px-4 pb-4 pt-2 md:hidden">
          {NAV.map((n) => <a key={n.id} href={n.href} onClick={() => go(n.href)} className="py-2.5 text-text2">{t(`nav.${n.id}`)}</a>)}
          <div className="mt-2 flex items-center gap-2">{controls}</div>
        </div>
      )}
    </header>
  )
}
