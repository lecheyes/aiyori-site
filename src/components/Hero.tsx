import { Download } from 'lucide-react'
import { useI18n } from '../i18n'
import { GithubIcon } from './GithubIcon'
import { LINKS, VERSION, asset } from '../lib/links'

type Os = 'windows' | 'linux' | 'other'

function detectOs(): Os {
  const ua = navigator.userAgent
  // Android e iOS primeiro: o UA do Android contém "Linux".
  if (/Android|iPhone|iPad|iPod|Macintosh/.test(ua)) return 'other'
  if (/Windows/.test(ua)) return 'windows'
  if (/Linux|X11/.test(ua)) return 'linux'
  return 'other'
}

const HREF: Record<Os, string> = { windows: LINKS.windows, linux: LINKS.appimage, other: '#download' }

export function Hero() {
  const { t } = useI18n()
  const os = detectOs()
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-16 pt-32 text-center sm:px-6 sm:pt-40">
      <a href={LINKS.release} target="_blank" rel="noreferrer" className="pill">
        <span className="font-mono">{VERSION}</span>
        <span className="h-3 w-px bg-line" aria-hidden="true" />
        <span>{t('hero.badge')}</span>
      </a>
      <h1 className="mx-auto mt-7 max-w-3xl text-balance text-[2.25rem] font-medium leading-[1.08] tracking-[-0.025em] sm:text-6xl">{t('hero.title')}</h1>
      <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-muted sm:text-lg">{t('hero.subtitle')}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a className="btn btn-primary" href={HREF[os]}>
          <Download size={16} aria-hidden="true" /> {t(`hero.cta.${os}`)}
        </a>
        <a className="btn btn-ghost" href={LINKS.repo} target="_blank" rel="noreferrer">
          <GithubIcon size={16} /> GitHub
        </a>
      </div>
      <p className="mt-4 text-sm text-muted">
        <a href="#download" className="underline decoration-line underline-offset-4 hover:text-text">{t('hero.allPlatforms')}</a>
      </p>
      <div className="hero-stage mt-14">
        <figure className="hero-shot">
          <img src={asset('screenshots/animes-home.webp')} alt={t('hero.alt')} width={1280} height={800} fetchPriority="high" className="block h-auto w-full" />
        </figure>
      </div>
    </section>
  )
}
