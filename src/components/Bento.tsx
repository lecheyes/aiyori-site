import { Captions, Smartphone, AudioLines, MonitorCog, ShieldCheck } from 'lucide-react'
import { useI18n } from '../i18n'
import { KanaSea } from './KanaSea'

// Specs são nomes técnicos (iguais nos 4 idiomas), por isso ficam no código.
const CELLS = [
  { id: 'subs', Icon: Captions, span: 'md:col-span-3', specs: ['POST /api/srs/sync', 'Anki TSV', 'Markdown'] },
  { id: 'remote', Icon: Smartphone, span: 'md:col-span-3', specs: ['QR / PIN', 'WebRTC 1080p', '/ws/remote'] },
  { id: 'ai', Icon: AudioLines, span: 'md:col-span-2', specs: ['Ollama', 'edge-tts', 'kokoro-onnx'] },
  { id: 'platform', Icon: MonitorCog, span: 'md:col-span-2', specs: ['Tauri v2', 'SQLite WAL', 'Docker'] },
  { id: 'privacy', Icon: ShieldCheck, span: 'md:col-span-2', specs: ['127.0.0.1:18770', 'MIT'] },
] as const

export function Bento() {
  const { t } = useI18n()
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h2 className="h2">{t('bento.title')}</h2>
      <p className="lede">{t('bento.subtitle')}</p>
      <ul className="lattice mt-12 md:grid-cols-6">
        {CELLS.map(({ id, Icon, span, specs }) => (
          <li key={id} className={`relative isolate flex flex-col p-6 sm:p-8 ${span}`}>
            <KanaSea onHover />
            <Icon size={20} className="text-accent" aria-hidden="true" />
            <h3 className="mt-5 text-lg font-medium">{t(`bento.${id}.title`)}</h3>
            <p className="mt-2 text-sm text-muted">{t(`bento.${id}.body`)}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-6">
              {specs.map((s) => <li key={s} className="spec">{s}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
