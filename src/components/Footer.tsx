import { Palette } from 'lucide-react'
import { useI18n } from '../i18n'
import { THEMES, useTheme } from '../hooks/useTheme'
import { Menu } from './Menu'
import { LINKS, asset } from '../lib/links'

export function Footer() {
  const { t } = useI18n()
  const { theme, setTheme } = useTheme()
  const links = [
    [t('footer.docs'), asset('guide/')], [t('footer.changelog'), LINKS.changelog],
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
              <li key={href}><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="text-muted transition-colors duration-200 hover:text-text">{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="w-fit">
          <Menu label={t('footer.theme')} icon={<Palette size={18} aria-hidden="true" />} value={theme} onChange={setTheme} up align="auto"
            options={THEMES.map((x) => ({ value: x, label: t(`themes.${x}`) }))} />
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-10 text-xs text-muted sm:px-6">{t('footer.credits')}</p>
    </footer>
  )
}
