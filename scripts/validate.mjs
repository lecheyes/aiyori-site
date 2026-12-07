import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const langs = ['pt-BR', 'en', 'es', 'ja']
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => typeof v === 'object' && v ? flat(v, `${p}${k}.`) : [`${p}${k}`])
const keys = Object.fromEntries(langs.map((l) => [l, new Set(flat(JSON.parse(readFileSync(`src/i18n/${l}.json`, 'utf8'))))]))
let bad = 0
for (const l of langs.slice(1)) {
  for (const k of keys['pt-BR']) if (!keys[l].has(k)) { console.log(`falta em ${l}: ${k}`); bad++ }
  for (const k of keys[l]) if (!keys['pt-BR'].has(k)) { console.log(`sobra em ${l}: ${k}`); bad++ }
}
console.log(`i18n: ${keys['pt-BR'].size} chaves, ${bad ? bad + ' divergências' : 'paridade 100%'}`)

const emoji = /\p{Extended_Pictographic}/u
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p] })
let em = 0
for (const f of walk('src')) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => { if (emoji.test(line)) { console.log(`emoji: ${f}:${i + 1}`); em++ } })
}
console.log(`emojis: ${em}`)
process.exit(bad || em ? 1 : 0)
