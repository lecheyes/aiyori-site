import { useEffect, useRef } from 'react'

const KANA = 'あいうえおかきくけこさしすせそたちつてとなにのはひふへほまみむもやゆよらりるれろわをんアイヨリ'

/**
 * Fundo decorativo de ondas de kana. No topo fica sempre visível;
 * com `onHover`, aparece (e só então anima) quando o ponteiro está sobre o elemento pai.
 */
export function KanaSea({ onHover = false }: { onHover?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !host || !ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0, h = 0, cell = 16, time = 0, last = 0, frame = 0, visible = true, hovered = false
    let base = '', crest = ''

    const colors = () => {
      const css = getComputedStyle(document.documentElement)
      base = css.getPropertyValue('--glow').trim()
      crest = css.getPropertyValue('--accent').trim()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (let y = cell / 2, j = 0; y < h; y += cell, j++) {
        for (let x = cell / 2, i = 0; x < w; x += cell, i++) {
          const wave = Math.sin(i * .22 + time * 1.3 + j * .35) + Math.sin(i * .09 - time * .8 + j * .7)
          if (wave < -.4) continue
          ctx.fillStyle = wave > 1.35 ? crest : base
          ctx.globalAlpha = wave > 1.35 ? .55 : .14 + Math.max(0, wave) * .2
          ctx.fillText(KANA[(i * 7 + j * 13) % KANA.length], x, y)
        }
      }
      ctx.globalAlpha = 1
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      cell = window.innerWidth < 640 ? 19 : 16
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.font = '12px Consolas, "Yu Gothic UI", Meiryo, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      draw()
    }

    // ~30 quadros por segundo bastam para uma onda lenta e gastam metade da CPU.
    const loop = (ts: number) => {
      frame = requestAnimationFrame(loop)
      if (ts - last < 32) return
      time += Math.min(.05, last ? (ts - last) / 1000 : 0)
      last = ts
      draw()
    }

    const sync = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (visible && (!onHover || hovered) && !document.hidden && !still.matches) frame = requestAnimationFrame(loop)
      else draw()
    }

    const enter = () => { hovered = true; sync() }
    const leave = () => { hovered = false; sync() }

    colors()
    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync() })
    seen.observe(canvas)
    const theme = new MutationObserver(() => { colors(); draw() })
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    if (onHover) {
      host.addEventListener('pointerenter', enter)
      host.addEventListener('pointerleave', leave)
    }
    document.addEventListener('visibilitychange', sync)
    still.addEventListener('change', sync)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      theme.disconnect()
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', sync)
      still.removeEventListener('change', sync)
    }
  }, [onHover])

  return <canvas ref={ref} className={onHover ? 'kana-card' : 'kana-sea'} aria-hidden="true" />
}
