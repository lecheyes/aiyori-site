import { UserX, EyeOff, FileCheck2, Scale } from 'lucide-react'
import { useI18n } from '../i18n'

const ITEMS = [{ id: 's1', Icon: UserX }, { id: 's2', Icon: EyeOff }, { id: 's3', Icon: FileCheck2 }, { id: 's4', Icon: Scale }] as const

export function Security() {
  const { t } = useI18n()
  return (
    <section id="security" className="mx-auto max-w-5xl px-4 py-28 sm:px-6">
      <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{t('security.title')}</h2>
      <p className="mt-3 max-w-xl text-muted">{t('security.subtitle')}</p>
      <ul className="mt-14 grid border-t border-line md:grid-cols-2">
        {ITEMS.map(({ id, Icon }) => (
          <li key={id} className="flex gap-4 border-b border-line py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8">
            <Icon size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h3 className="font-medium">{t(`security.${id}.title`)}</h3>
              <p className="mt-1 text-sm text-muted">{t(`security.${id}.body`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
