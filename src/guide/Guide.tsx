import { useEffect, useState } from 'react'
import { ChevronRight, Languages } from 'lucide-react'
import { useI18n, LANGS, LANG_LABEL } from '../i18n'
import { Menu } from '../components/Menu'
import { Footer } from '../components/Footer'
import { GithubIcon } from '../components/GithubIcon'
import { LINKS, asset } from '../lib/links'
import { SECTIONS, type Block } from './content'

/** Destaca no índice a seção que está na tela. */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id)
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-20% 0px -70% 0px' },
    )
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) seen.observe(el) })
    return () => seen.disconnect()
  }, [])
  return active
}

function Blocks({ blocks }: { blocks: Block[] }) {
  const { t } = useI18n()
  const g = (k: string) => t(`guide.${k}`)
  return blocks.map((b, i) => {
    if ('p' in b) return <p key={i} className="mt-4 text-text2">{g(b.p)}</p>
    if ('ol' in b) return <ol key={i} className="mt-4 list-decimal space-y-2 pl-5 text-text2 marker:text-muted">{b.ol.map((k) => <li key={k}>{g(k)}</li>)}</ol>
    if ('ul' in b) return <ul key={i} className="mt-4 list-disc space-y-2 pl-5 text-text2 marker:text-muted">{b.ul.map((k) => <li key={k}>{g(k)}</li>)}</ul>
    if ('code' in b) return <pre key={i} className="snippet mt-4" tabIndex={0}><code>{b.code}</code></pre>
    if ('link' in b) return (
      <p key={i} className={b.button ? 'mt-5' : 'mt-3'}>
        <a className={b.button ? 'btn btn-primary' : 'link'} href={b.link} {...(b.link.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{g(b.label)}</a>
      </p>
    )
    return (
      <details key={i} className="fold mt-3">
        <summary><ChevronRight size={16} aria-hidden="true" /> {b.raw ? b.details : g(b.details)}</summary>
        <div className="px-4 pb-4"><Blocks blocks={b.blocks} /></div>
      </details>
    )
  })
}

export default function Guide() {
  const { t, lang, setLang } = useI18n()
  const active = useActiveSection()
  const toc = SECTIONS.map((s) => (
    <li key={s.id}>
      <a href={`#${s.id}`} className="toc-link" aria-current={active === s.id ? 'true' : undefined}>{t(`guide.${s.id}.title`)}</a>
    </li>
  ))

  return (
    <>
      <header className="topbar fixed inset-x-0 top-0 z-50">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6" aria-label={t('nav.label')}>
          <a href={asset('')} className="flex items-center gap-2.5 font-semibold" aria-label={t('nav.home')}>
            <img src={asset('assets/aiyori-logo.png')} alt="" width={24} height={24} className="rounded-md" />
            <span>Aiyori Hub</span>
          </a>
          <div className="flex items-center gap-2">
            <Menu label={t('nav.language')} icon={<Languages size={18} aria-hidden="true" />} value={lang} onChange={setLang}
              options={LANGS.map((x) => ({ value: x, label: LANG_LABEL[x], lang: x }))} />
            <a className="btn btn-ghost btn-sm" href={LINKS.repo} target="_blank" rel="noreferrer"><GithubIcon size={15} /> GitHub</a>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6 md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
        <nav aria-label={t('guide.toc')} className="hidden md:block">
          <ul className="sticky top-24 flex flex-col gap-0.5">{toc}</ul>
        </nav>

        <main className="min-w-0 max-w-2xl">
          <h1 className="text-4xl font-medium tracking-tight">{t('guide.title')}</h1>
          <p className="mt-3 text-muted">{t('guide.lede')}</p>
          <details className="fold mt-6 md:hidden">
            <summary><ChevronRight size={16} aria-hidden="true" /> {t('guide.toc')}</summary>
            <ul className="px-2 pb-3">{toc}</ul>
          </details>

          {SECTIONS.map((s, i) => (
            <section key={s.id} id={s.id} className="mt-12 border-t border-line pt-10">
              <h2 className="h2">{i < 6 ? `${i + 1}. ` : ''}{t(`guide.${s.id}.title`)}</h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}
        </main>
      </div>
      <Footer />
    </>
  )
}
