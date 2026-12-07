import { useI18n } from '../i18n'
import { LINKS, VERSION, asset } from '../lib/links'

export function Footer() {
  const { t } = useI18n()
  const links = [
    ['footer.repo', LINKS.repo], ['footer.releases', LINKS.releases],
    ['footer.checksums', LINKS.checksums], ['footer.docs', LINKS.docs], ['footer.licenses', LINKS.licenses],
  ] as const
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 text-sm sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5 font-semibold">
          <img src={asset('assets/aiyori-logo.png')} alt="" width={20} height={20} className="rounded" /> Aiyori
          <span className="font-mono text-xs font-normal text-muted">{VERSION}</span>
        </div>
        <nav aria-label={t('footer.project')}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(([k, href]) => (
              <li key={k}><a href={href} target="_blank" rel="noreferrer" className="text-muted transition-colors duration-200 hover:text-text">{t(k)}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-8 text-xs text-muted sm:px-6">{t('footer.license')}</p>
    </footer>
  )
}
