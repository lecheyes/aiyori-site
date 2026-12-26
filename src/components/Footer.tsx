import { Palette } from 'lucide-react'
import { useI18n } from '../i18n'
import { THEMES, useTheme, type Theme } from '../hooks/useTheme'
import { LINKS, asset } from '../lib/links'

export function Footer() {
  const { t } = useI18n()
  const { theme, setTheme } = useTheme()
  const links = [
    [t('footer.docs'), LINKS.docs], [t('footer.changelog'), LINKS.changelog],
    [t('footer.security'), LINKS.security], ['GitHub', LINKS.repo], [t('footer.license'), LINKS.license],
  ] as const
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-10 text-sm sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5 font-semibold">
          <img src={asset('assets/aiyori-logo.png')} alt="" width={20} height={20} loading="lazy" className="rounded" /> Aiyori Hub
        </div>
        <nav aria-label={t('footer.project')}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noreferrer" className="text-muted transition-colors duration-200 hover:text-text">{label}</a></li>
            ))}
          </ul>
        </nav>
        <label className="relative w-fit">
          <Palette size={13} className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <select className="select" aria-label={t('footer.theme')} value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
            {THEMES.map((x) => <option key={x} value={x}>{t(`themes.${x}`)}</option>)}
          </select>
        </label>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-10 text-xs text-muted sm:px-6">{t('footer.credits')}</p>
    </footer>
  )
}
