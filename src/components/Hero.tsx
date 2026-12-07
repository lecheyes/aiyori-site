import { Download } from 'lucide-react'
import { useI18n } from '../i18n'
import { GithubIcon } from './GithubIcon'
import { ShowcaseFrame } from './ShowcaseFrame'
import { LINKS, asset } from '../lib/links'

export function Hero() {
  const { t } = useI18n()
  return (
    <section id="top" className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-28 pt-36 text-center sm:px-6 sm:pt-44">
      <img src={asset('assets/aiyori-logo.png')} alt="" width={72} height={72} className="size-[72px] rounded-card" />
      <h1 className="mt-8 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">{t('hero.title')}</h1>
      <p className="mt-4 max-w-lg text-base text-muted">{t('hero.subtitle')}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a className="btn btn-primary" href={LINKS.download}>
          <Download size={16} aria-hidden="true" /> {t('hero.download')}
        </a>
        <a className="btn btn-ghost" href={LINKS.repo} target="_blank" rel="noreferrer">
          <GithubIcon size={16} /> {t('hero.github')}
        </a>
      </div>
      <p className="mt-3 font-mono text-xs text-muted">{t('hero.downloadMeta')}</p>
      <div className="mt-20 w-full"><ShowcaseFrame /></div>
    </section>
  )
}
