# DESIGN.md — Aiyori Site

Landing de software desktop, escura e translúcida. Fonte dos tokens: `AiyoriHub/web/styles.css` (l.4-40), lido em modo somente leitura.

> **Atenção:** o AiyoriHub tem **um único tema escuro** (sem `data-theme`). Os temas `dark` (Seanime) e `light` abaixo **não existem lá**: são derivados da mesma escala e marcados como *derivado*. Revisar antes de tratar como oficial.

## Logo
`public/assets/aiyori-logo.png` (copiado de `AiyoriHub/web/logo.png`). Não existe SVG oficial; vetorizar só com aprovação.

## Tipografia
- Família: `'AySans', 'Segoe UI', sans-serif` (AySans = Google Sans, OFL; `@font-face` com `local('Google Sans')` + `GoogleSans.ttf`, `font-display: swap`).
- Mono: `Consolas, 'Cascadia Mono', monospace`. Pesos: 400, 500, 600, 700.
- Copiar `GoogleSans.ttf` e `OFL.txt` para `public/fonts/` quando o site for montado.

## Paleta base — Sapphire nightfall whisper
| Token | Valor |
|---|---|
| --brand | #0474C4 |
| --brand-600 / 500 / 400 / 200 | #06457F / #5379AE / #A8C4EC / #DCE9FA |
| --gray-50 / 200 / 400 / 950 | #F0F4FA / #C9D6E8 / #8B9BB4 / #111523 |
| --bg / --bg2 / --paper | #0E111B / #131726 / #191E2F |
| --surface / --surface-2 | #262B40 / #2C444C |
| --text / --text2 / --muted | #F0F4FA / #C9D6E8 / #8B9BB4 |
| --accent / --accent-hover | var(--brand-400) / var(--brand-200) |
| --ok / --warn / --bad | #5ee39b / #f6c25b / #f2727f |

Forma e movimento: `--radius 12px`, `--r-sm 8px`, `--shadow 0 14px 40px rgba(4,9,20,.62)`, `--ease cubic-bezier(.22,1,.36,1)`, `--ease-io cubic-bezier(.4,0,.2,1)`, durações `.15s/.25s/.35s`.

## Superfícies translúcidas (estilo Seanime)
- `--glass rgba(38,43,64,.84)`, `--glass-soft rgba(38,43,64,.48)`, `--subtle rgba(38,43,64,.56)`, `--subtle-hi rgba(44,68,76,.78)`.
- Borda: `--glass-border rgba(83,121,174,.28)` (1px).
- Painéis: `backdrop-filter: blur(16px) saturate(1.2)` + borda + sombra. Fallback sólido (`--paper`) sem suporte a backdrop-filter.

## Temas (`<html data-theme="...">`)
| Token | `aiyori` (padrão, real) | `dark` (Seanime, derivado) | `light` (derivado) |
|---|---|---|---|
| --bg | #070708 | #0B0B0F | #F0F4FA |
| --paper | #0B0B0D | #141418 | #FFFFFF |
| --glass | rgba(11,11,13,.72) | rgba(24,24,30,.80) | rgba(255,255,255,.80) |
| --glass-border | rgba(255,255,255,.09) | rgba(255,255,255,.08) | rgba(6,69,127,.18) |
| --text | #EDEEF3 | #EDEDF2 | #111523 |
| --muted | #8F91A0 | #8A8A96 | #5B6B85 |
| --accent | #9DAEF2 | #A8C4EC | #06457F |

`color-scheme`: dark em `aiyori`/`dark`, light em `light`. Persistir escolha em `localStorage`; o primeiro acesso é sempre `aiyori` (site dark-first).

**Landing (26/12/2026):** o tema `aiyori` do site usa fundo preto profundo com acento safira/violeta (`--glow #5B62D6` só no brilho radial). A paleta base acima segue sendo a referência do app.

## Ícones
- Somente SVG monocromático (`currentColor`, stroke 1.5-2px, ex.: Lucide). **Zero emojis na UI**, inclusive em botões, listas e títulos.
- Todo ícone sem texto precisa de `aria-label`.

## i18n obrigatório: `pt-BR`, `en`, `es`, `ja`
- Nenhum texto fixo em componentes; tudo via chaves em `src/i18n/{pt-BR,en,es,ja}.json`.
- Idioma inicial por `navigator.language`, com seletor visível e persistência. Atualizar `<html lang>`.
- Layout tolerante a textos 40% maiores (es) e sem quebra de palavra em `ja`; fonte com fallback CJK (`'Yu Gothic UI', 'Meiryo'`).

## Padrão da landing (via ui-ux-pro-max, só estrutura)
Hero (proposta + CTA fixo) → grade de 4-6 recursos → casos de uso → prova/screenshots do app → CTA final.
O script sugeriu paleta rosa genérica: **descartada**.

## Checklist de entrega
- [ ] Sem emojis; ícones SVG
- [ ] `cursor: pointer` e hover 150-300ms
- [ ] Contraste ≥ 4.5:1 nos 3 temas
- [ ] Foco visível; `prefers-reduced-motion` respeitado
- [ ] Responsivo: 375, 768, 1024, 1440
- [ ] 4 idiomas completos e 3 temas verificados
