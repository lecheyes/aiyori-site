import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

interface Props<T extends string> {
  label: string
  icon: ReactNode
  value: T
  options: readonly { value: T; label: string; lang?: string }[]
  onChange: (v: T) => void
  /** Abre para cima (rodapé) e alinha à esquerda ou à direita do botão. */
  up?: boolean
  /** 'auto': à esquerda no mobile, à direita a partir de md (rodapé). */
  align?: 'left' | 'right' | 'auto'
}

/** Popover com a animação do captain.udp.re: opacidade + scale(0.9), 100ms. */
export function Menu<T extends string>({ label, icon, value, options, onChange, up, align = 'right' }: Props<T>) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const items = () => [...(root.current?.querySelectorAll<HTMLButtonElement>('[role=menuitemradio]') ?? [])]

  useEffect(() => {
    if (!open) return
    items().find((i) => i.ariaChecked === 'true')?.focus({ preventScroll: true })
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  const close = () => { setOpen(false); button.current?.focus({ preventScroll: true }) }

  const onKey = (e: KeyboardEvent) => {
    if (!open) return
    if (e.key === 'Escape') return close()
    if (e.key === 'Tab') return setOpen(false)
    const list = items()
    const i = list.indexOf(document.activeElement as HTMLButtonElement)
    const to: Record<string, number> = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }
    if (!(e.key in to)) return
    e.preventDefault()
    list[(to[e.key] + list.length) % list.length]?.focus()
  }

  return (
    <div ref={root} className="relative" onKeyDown={onKey}>
      <button ref={button} type="button" className="icon-btn" aria-label={label} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {icon}
      </button>
      <div role="menu" aria-label={label} inert={!open} data-open={open}
        className={`popover ${up ? 'bottom-full mb-1' : 'top-full mt-1'} ${{ left: 'left-0', right: 'right-0', auto: 'left-0 md:left-auto md:right-0' }[align]}`}
        style={{ transformOrigin: `${up ? 'bottom' : 'top'} ${align === 'auto' ? 'center' : align}` }}>
        <p className="px-3 py-2 text-xs text-muted">{label}</p>
        {options.map((o) => (
          <button key={o.value} type="button" role="menuitemradio" aria-checked={o.value === value} lang={o.lang} className="menu-item"
            onClick={() => { onChange(o.value); close() }}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}
