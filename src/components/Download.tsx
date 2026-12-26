import { useState } from 'react'
import { AppWindow, Terminal, Apple, Container, Download, Copy, Check, ShieldCheck } from 'lucide-react'
import { useI18n } from '../i18n'
import { DOCKER_SNIPPET, LINKS } from '../lib/links'
import { useReleases } from '../lib/release'

function CopyButton({ text }: { text: string }) {
  const { t } = useI18n()
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
    window.setTimeout(() => setState('idle'), 2500)
  }
  return (
    <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>
      {state === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span aria-live="polite">{t(`download.copy.${state}`)}</span>
    </button>
  )
}

export function DownloadSection() {
  const { t } = useI18n()
  const { hub } = useReleases()
  const size = (mb: number | null) => (mb ? ` (${mb} MB)` : '')
  return (
    <section id="download" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h2 className="h2">{t('download.title')}</h2>
      <p className="lede">{t('download.subtitle')}</p>

      <div className="lattice mt-12 md:grid-cols-3">
        <article className="flex flex-col p-6">
          <h3 className="flex items-center gap-2 font-medium"><AppWindow size={18} className="text-accent" aria-hidden="true" /> Windows</h3>
          <p className="mt-2 text-sm text-muted">{t('download.windows')}</p>
          <div className="mt-auto pt-6">
            <a className="btn btn-primary btn-sm" href={hub.windows.url}><Download size={14} aria-hidden="true" /> .exe{size(hub.windows.mb)}</a>
          </div>
        </article>
        <article className="flex flex-col p-6">
          <h3 className="flex items-center gap-2 font-medium"><Terminal size={18} className="text-accent" aria-hidden="true" /> Linux</h3>
          <p className="mt-2 text-sm text-muted">{t('download.linux')}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <a className="btn btn-primary btn-sm" href={hub.appimage.url}><Download size={14} aria-hidden="true" /> .AppImage{size(hub.appimage.mb)}</a>
            <a className="btn btn-ghost btn-sm" href={hub.deb.url}>.deb{size(hub.deb.mb)}</a>
          </div>
        </article>
        <article className="flex flex-col p-6">
          <h3 className="flex items-center gap-2 font-medium"><Apple size={18} className="text-accent" aria-hidden="true" /> macOS</h3>
          <p className="mt-2 text-sm text-muted">{t(hub.dmg ? 'download.macosDmg' : 'download.macos')}</p>
          <div className="mt-auto pt-6">
            {hub.dmg
              ? <a className="btn btn-primary btn-sm" href={hub.dmg.url}><Download size={14} aria-hidden="true" /> .dmg{size(hub.dmg.mb)}</a>
              : <a className="btn btn-ghost btn-sm" href={LINKS.source} target="_blank" rel="noreferrer">{t('download.source')}</a>}
          </div>
        </article>
        <article className="min-w-0 p-6 md:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-medium"><Container size={18} className="text-accent" aria-hidden="true" /> Docker</h3>
            <CopyButton text={DOCKER_SNIPPET} />
          </div>
          <p className="mt-2 text-sm text-muted">{t('download.docker')} <a className="link" href={LINKS.dockerDocs} target="_blank" rel="noreferrer">docs/DOCKER.md</a></p>
          <pre className="snippet mt-4" tabIndex={0}><code>{DOCKER_SNIPPET}</code></pre>
        </article>
      </div>

      <p className="mt-5 flex items-start gap-2 text-sm text-muted">
        <ShieldCheck size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
        <span>{t('download.verify')} <a className="link" href={hub.checksums}>SHA256SUMS.txt</a> · <a className="link" href={hub.page} target="_blank" rel="noreferrer">{hub.version}</a></span>
      </p>
    </section>
  )
}
