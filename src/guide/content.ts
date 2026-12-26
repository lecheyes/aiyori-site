import { DOCKER_SNIPPET, LINKS } from '../lib/links'

// Estrutura do guia. Textos em i18n (guide.*); comandos e nomes técnicos ficam aqui.
export type Block =
  | { p: string }
  | { ol: string[] }
  | { ul: string[] }
  | { code: string }
  | { link: string; label: string; button?: boolean }
  | { details: string; raw?: boolean; blocks: Block[] }

export interface Section { id: string; blocks: Block[] }

const keys = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}${i + 1}`)

export const SECTIONS: Section[] = [
  {
    id: 'install',
    blocks: [
      { link: '../#download', label: 'install.cta', button: true },
      { p: 'install.intro' },
      { details: 'Windows', raw: true, blocks: [
        { ol: keys('install.win', 3) },
        { code: 'Get-FileHash .\\Aiyori.Hub_*_x64-setup.exe -Algorithm SHA256' },
      ] },
      { details: 'Linux', raw: true, blocks: [
        { p: 'install.linux' },
        { code: 'chmod +x Aiyori.Hub_*_amd64.AppImage\n./Aiyori.Hub_*_amd64.AppImage\n\n# .deb\nsudo apt install ./Aiyori.Hub_*_amd64.deb' },
      ] },
      { details: 'macOS', raw: true, blocks: [
        { p: 'install.mac' },
        { code: `git clone ${LINKS.repo}.git\ncd Aiyori-Hub\npython3.12 -m venv venv\nvenv/bin/pip install -r requirements.txt\nvenv/bin/python -m hub.server` },
      ] },
      { details: 'Docker / NAS', raw: true, blocks: [
        { p: 'install.docker' },
        { code: DOCKER_SNIPPET },
        { link: LINKS.dockerDocs, label: 'install.dockerDocs' },
      ] },
    ],
  },
  { id: 'first', blocks: [{ p: 'first.intro' }, { ol: keys('first.s', 5) }, { p: 'first.note' }] },
  { id: 'library', blocks: [{ p: 'library.p1' }, { p: 'library.p2' }] },
  { id: 'plugins', blocks: [{ p: 'plugins.p1' }, { ul: keys('plugins.i', 3) }, { p: 'plugins.note' }] },
  { id: 'extension', blocks: [
    { p: 'extension.intro' },
    { link: LINKS.extension + '/releases/latest', label: 'extension.cta', button: true },
    { ol: keys('extension.s', 5) },
    { p: 'extension.keys' },
  ] },
  { id: 'phone', blocks: [{ p: 'phone.intro' }, { ol: keys('phone.s', 4) }, { p: 'phone.note' }] },
  { id: 'extras', blocks: [
    { details: 'extras.ai', blocks: [{ p: 'extras.aiText' }] },
    { details: 'extras.anilist', blocks: [{ p: 'extras.anilistText' }] },
    { details: 'extras.downloads', blocks: [{ p: 'extras.downloadsText' }] },
  ] },
  { id: 'update', blocks: [
    { p: 'update.p1' },
    { p: 'update.p2' },
    { code: 'git pull\ndocker compose up -d --build' },
    { p: 'update.p3' },
  ] },
  { id: 'trouble', blocks: [
    { details: 'trouble.open', blocks: [{ ul: keys('trouble.openI', 3) }] },
    { details: 'trouble.phone', blocks: [{ ul: keys('trouble.phoneI', 3) }] },
    { details: 'trouble.translate', blocks: [{ p: 'trouble.translateText' }] },
    { details: 'trouble.download', blocks: [{ p: 'trouble.downloadText' }] },
    { p: 'trouble.report' },
    { link: LINKS.repo + '/issues', label: 'trouble.issues' },
    { link: LINKS.repo + '/security/advisories/new', label: 'trouble.security' },
  ] },
]
