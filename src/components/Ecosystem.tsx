import { ArrowLeftRight, Download } from 'lucide-react'
import { useI18n } from '../i18n'
import { GithubIcon } from './GithubIcon'
import { LINKS } from '../lib/links'
import { useReleases } from '../lib/release'

const CHANNELS = ['/ws/remote', 'WebRTC', 'POST /api/srs/sync']

export function Ecosystem() {
  const { t } = useI18n()
  const { hub, ext } = useReleases()
  return (
    <section id="ecosystem" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h2 className="h2">{t('ecosystem.title')}</h2>
      <p className="lede">{t('ecosystem.subtitle')}</p>
      <div className="link-diagram mt-12">
        <article>
          <h3 className="font-medium">Aiyori Hub <span className="spec ml-2">{hub.version}</span></h3>
          <p className="mt-2 text-sm text-muted">{t('ecosystem.hub')}</p>
        </article>
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <span className="text-xs text-accent">{t('ecosystem.protocol')}</span>
          <ArrowLeftRight size={18} className="text-muted" aria-hidden="true" />
          <ul className="flex flex-col items-center gap-1.5">
            {CHANNELS.map((c) => <li key={c} className="spec">{c}</li>)}
          </ul>
        </div>
        <article>
          <h3 className="font-medium">Aiyori Extension <span className="spec ml-2">{ext.version}</span></h3>
          <p className="mt-2 text-sm text-muted">{t('ecosystem.ext')}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a className="btn btn-ghost btn-sm" href={ext.zip}><Download size={14} aria-hidden="true" /> .zip</a>
            <a className="btn btn-ghost btn-sm" href={LINKS.extension} target="_blank" rel="noreferrer"><GithubIcon size={14} /> lecheyes/aiyori-extension</a>
          </div>
        </article>
      </div>
    </section>
  )
}
