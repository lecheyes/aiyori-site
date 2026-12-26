import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'

// A fala em japonês é a mesma nos 4 idiomas; a tradução vem do i18n.
const LINES = [['l1', '今日はいい天気ですね'], ['l2', 'また明日ね'], ['l3', '一緒に行こう']] as const
const HOLD = 18

/** Demonstra a legenda dupla: digita a fala e depois revela a tradução. */
export function DualSubtitle() {
  const { t } = useI18n()
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [step, setStep] = useState({ line: 0, chars: 0 })
  const [id, ja] = LINES[step.line]

  useEffect(() => {
    if (still) return
    const timer = window.setInterval(() => {
      setStep(({ line, chars }) => chars > LINES[line][1].length + HOLD
        ? { line: (line + 1) % LINES.length, chars: 0 }
        : { line, chars: chars + 1 })
    }, 110)
    return () => window.clearInterval(timer)
  }, [still])

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 text-center sm:px-6">
      <p className="sr-only">{t('subtitles.label')}</p>
      <div aria-hidden="true" className="subtitle-box px-6 py-8">
        <p lang="ja" className="min-h-9 text-2xl text-text">{still ? ja : ja.slice(0, step.chars)}</p>
        <p className="min-h-6 text-sm text-accent">{still || step.chars > ja.length ? t(`subtitles.${id}`) : ''}</p>
      </div>
    </div>
  )
}
