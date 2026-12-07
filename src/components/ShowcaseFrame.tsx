import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { useI18n } from '../i18n'
import { asset } from '../lib/links'

// Print real do Aiyori Hub (1440x900): página de Sangatsu no Lion.
const SRC = 'screenshots/hub.jpg'

export function ShowcaseFrame() {
  const { t } = useI18n()
  const [failed, setFailed] = useState(false)
  return (
    <figure aria-label={t('showcase.label')} className="aspect-[16/10] overflow-hidden rounded-card border border-line bg-bg2">
      {failed ? (
        <div className="flex size-full flex-col items-center justify-center gap-2 p-6 text-center">
          <ImageIcon size={20} className="text-muted" aria-hidden="true" />
          <p className="text-xs text-muted">{t('showcase.fallbackTitle')}</p>
        </div>
      ) : (
        <img src={asset(SRC)} alt={t('showcase.alt')} width={1440} height={900} onError={() => setFailed(true)} className="size-full object-cover object-top" />
      )}
    </figure>
  )
}
