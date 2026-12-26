import { useI18n } from '../i18n'
import { LINKS } from '../lib/links'

export function Disclaimer() {
  const { t } = useI18n()
  return (
    <section id="disclaimer" className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <h2 className="h2">{t('disclaimer.title')}</h2>
      <p className="mt-5 text-pretty text-sm text-text2 sm:text-base">{t('disclaimer.body')}</p>
      <p className="mt-6 text-pretty text-sm text-text2 sm:text-base">
        {t('disclaimer.contact')} <a className="link" href={`${LINKS.repo}/issues`} target="_blank" rel="noreferrer">{t('disclaimer.contactLink')}</a>
      </p>
    </section>
  )
}
