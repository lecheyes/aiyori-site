import { useI18n } from '../i18n'

const IDS = ['hub', 'ext'] as const

export function Ecosystem() {
  const { t } = useI18n()
  return (
    <section id="ecosystem" className="mx-auto max-w-5xl px-4 py-28 sm:px-6">
      <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{t('ecosystem.title')}</h2>
      <p className="mt-3 max-w-xl text-muted">{t('ecosystem.subtitle')}</p>
      <div className="mt-14 grid border-t border-line md:grid-cols-2">
        {IDS.map((id) => (
          <article key={id} className="border-b border-line py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8">
            <h3 className="font-medium">{t(`ecosystem.${id}.name`)}</h3>
            <p className="font-mono text-xs text-muted">{t(`ecosystem.${id}.kind`)}</p>
            <p className="mt-3 text-sm text-muted">{t(`ecosystem.${id}.desc`)}</p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted">{t('ecosystem.note')}</p>
    </section>
  )
}
