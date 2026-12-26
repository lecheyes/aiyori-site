import { ArrowRight, Download } from 'lucide-react'
import { useI18n } from '../i18n'
import { GithubIcon } from './GithubIcon'
import { LINKS, asset } from '../lib/links'
import { useReleases } from '../lib/release'
import { KanaSea } from './KanaSea'

type Os = 'windows' | 'linux' | 'other'

function detectOs(): Os {
  const ua = navigator.userAgent
  // Android e iOS primeiro: o UA do Android contém "Linux".
  if (/Android|iPhone|iPad|iPod|Macintosh/.test(ua)) return 'other'
  if (/Windows/.test(ua)) return 'windows'
  if (/Linux|X11/.test(ua)) return 'linux'
  return 'other'
}

export function Hero() {
  const { t } = useI18n()
  const os = detectOs()
  const { hub } = useReleases()
  const href: Record<Os, string> = { windows: hub.windows.url, linux: hub.appimage.url, other: '#download' }
  return (
    <div className="relative isolate">
    <KanaSea />
    <section id="top" className="mx-auto max-w-6xl px-4 pb-16 pt-32 text-center sm:px-6 sm:pt-40">
      <div className="mb-6">
        <a href={asset('guide/')} className="btn btn-ghost">
          {t('hero.howto')} <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
      <a href={hub.page} target="_blank" rel="noreferrer" className="pill">
        <span className="font-mono">{hub.version}</span>
        <span className="h-3 w-px bg-line" aria-hidden="true" />
        <span>{t('hero.badge')}</span>
      </a>
      <h1 className="mx-auto mt-7 max-w-3xl text-balance text-[2.25rem] font-medium leading-[1.08] tracking-[-0.025em] sm:text-6xl">{t('hero.title')}</h1>
      <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-muted sm:text-lg">{t('hero.subtitle')}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a className="btn btn-primary" href={href[os]}>
          <Download size={16} aria-hidden="true" /> {t(`hero.cta.${os}`)}
        </a>
        <a className="btn btn-ghost" href={LINKS.repo} target="_blank" rel="noreferrer">
          <GithubIcon size={16} /> GitHub
        </a>
      </div>
      <p className="mt-4 text-sm text-muted">
        <a href="#download" className="underline decoration-line underline-offset-4 hover:text-text">{t('hero.allPlatforms')}</a>
      </p>
      <figure className="hero-shot mt-14">
        <div className="hero-flare">
          <img src={asset('screenshots/animes-home.webp')} alt={t('hero.alt')} width={1280} height={800} fetchPriority="high" className="hero-img block h-auto w-full" />
        </div>
      </figure>
    </section>
    </div>
  )
}
