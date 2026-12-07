import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { useI18n } from '../i18n'
import { asset } from '../lib/links'

// Prints reais do Aiyori Hub (1440x900) em public/screenshots/.
const SHOTS = [
  { src: 'screenshots/home.jpg', alt: 'showcase.altHome' },
  { src: 'screenshots/settings.jpg', alt: 'showcase.altSettings' },
] as const

function Shot({ src, alt }: { src: string; alt: string }) {
  const { t } = useI18n()
  const [failed, setFailed] = useState(false)
  return (
    <div className="aspect-[16/10] overflow-hidden rounded-card border border-line bg-bg2">
      {failed ? (
        <div className="flex size-full flex-col items-center justify-center gap-2 p-6 text-center">
          <ImageIcon size={20} className="text-muted" aria-hidden="true" />
          <p className="text-xs text-muted">{t('showcase.fallbackTitle')}</p>
        </div>
      ) : (
        <img src={asset(src)} alt={t(alt)} width={1440} height={900} loading="lazy" onError={() => setFailed(true)} className="size-full object-cover object-top" />
      )}
    </div>
  )
}

export function ShowcaseFrame() {
  const { t } = useI18n()
  return (
    <figure aria-label={t('showcase.label')} className="grid gap-4 md:grid-cols-2">
      {SHOTS.map((s) => <Shot key={s.src} {...s} />)}
    </figure>
  )
}
