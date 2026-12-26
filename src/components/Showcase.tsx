import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Compass, GraduationCap, Film, Puzzle, Smartphone } from 'lucide-react'
import { useI18n } from '../i18n'
import { asset } from '../lib/links'
import { TABS, type Tab } from '../lib/showcase'

interface Shot { file: string; w: number; h: number; alt: string; phone?: boolean }

const VIEWS: Record<Tab, { Icon: typeof Compass; shots: Shot[] }> = {
  anime: { Icon: Compass, shots: [{ file: 'animes-discover', w: 1280, h: 800, alt: 'discover' }, { file: 'animes-calendar', w: 1280, h: 800, alt: 'calendar' }] },
  study: { Icon: GraduationCap, shots: [{ file: 'title-page', w: 1440, h: 900, alt: 'title' }] },
  cinema: { Icon: Film, shots: [{ file: 'cinema-movies', w: 1280, h: 800, alt: 'cinema' }] },
  plugins: { Icon: Puzzle, shots: [{ file: 'plugins', w: 1440, h: 900, alt: 'plugins' }] },
  remote: { Icon: Smartphone, shots: [{ file: 'mobile-remote', w: 390, h: 844, alt: 'remote', phone: true }] },
}

export function Showcase({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  const { t, lang } = useI18n()
  const refs = useRef<Partial<Record<Tab, HTMLButtonElement | null>>>({})
  const list = useRef<HTMLDivElement>(null)
  const [bar, setBar] = useState({ x: 0, y: 0, w: 0 })

  // O indicador acompanha a aba ativa, inclusive quando as abas quebram em várias linhas.
  useLayoutEffect(() => {
    const measure = () => {
      const b = refs.current[tab]
      if (b) setBar({ x: b.offsetLeft, y: b.offsetTop + b.offsetHeight - 2, w: b.offsetWidth })
    }
    measure()
    const sizes = new ResizeObserver(measure)
    if (list.current) sizes.observe(list.current)
    Object.values(refs.current).forEach((b) => b && sizes.observe(b))
    return () => sizes.disconnect()
  }, [tab, lang])

  const onKey = (e: KeyboardEvent) => {
    const i = TABS.indexOf(tab)
    const to: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }
    if (!(e.key in to)) return
    e.preventDefault()
    const next = TABS[(to[e.key] + TABS.length) % TABS.length]
    onTab(next)
    refs.current[next]?.focus()
  }

  return (
    <section id="showcase" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      {/* Alvos das âncoras do menu */}
      <span id="cinema" className="anchor" />
      <span id="remote" className="anchor" />
      <h2 className="h2">{t('showcase.title')}</h2>
      <p className="lede">{t('showcase.subtitle')}</p>

      <div ref={list} role="tablist" aria-label={t('showcase.label')} className="tabs mt-10" onKeyDown={onKey}>
        {TABS.map((id) => {
          const { Icon } = VIEWS[id]
          const on = id === tab
          return (
            <button key={id} ref={(el) => { refs.current[id] = el }} type="button" role="tab" id={`tab-${id}`} aria-selected={on} aria-controls={`panel-${id}`} tabIndex={on ? 0 : -1} className="tab" onClick={() => onTab(id)}>
              <Icon size={15} aria-hidden="true" /> {t(`showcase.${id}.tab`)}
            </button>
          )
        })}
        <span aria-hidden="true" className="tab-bar" style={{ width: bar.w, transform: `translate(${bar.x}px, ${bar.y}px)` }} />
      </div>

      {/* Todos os painéis ocupam a mesma célula: a troca não desloca o layout. */}
      <div className="mt-4 grid">
        {TABS.map((id) => (
          <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} inert={id !== tab} tabIndex={0} className="panel" data-active={id === tab}>
            <div className="stage">
              {VIEWS[id].shots.map((s, i) => (
                <img key={s.file} src={asset(`screenshots/${s.file}.webp`)} alt={t(`showcase.alt.${s.alt}`)} width={s.w} height={s.h} loading="lazy" decoding="async"
                  className={s.phone ? 'shot-phone' : VIEWS[id].shots.length > 1 ? (i === 0 ? 'shot-back' : 'shot-front') : 'shot-full'} />
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-sm text-muted">{t(`showcase.${id}.caption`)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
