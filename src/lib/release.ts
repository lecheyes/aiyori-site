import { useEffect, useState } from 'react'
import { LINKS } from './links'

interface File { url: string; mb: number | null }
export interface Releases {
  hub: { version: string; page: string; windows: File; appimage: File; deb: File; dmg: File | null; checksums: string }
  ext: { version: string; zip: string }
}

// Usado até a API responder, ou se ela falhar (ex.: limite de 60 consultas/hora por IP).
export const FALLBACK: Releases = {
  hub: {
    version: 'v3.1.0',
    page: LINKS.release,
    windows: { url: LINKS.windows, mb: 74 },
    appimage: { url: LINKS.appimage, mb: 230 },
    deb: { url: LINKS.deb, mb: 168 },
    dmg: null,
    checksums: LINKS.checksums,
  },
  ext: { version: 'v2.2.0', zip: LINKS.extensionZip },
}

const KEY = 'aiyori-releases'
const TTL = 60 * 60 * 1000

interface GhRelease { tag_name: string; html_url: string; assets: { name: string; size: number; browser_download_url: string }[] }

async function latest(repo: string): Promise<GhRelease> {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`GitHub ${res.status}`)
  return res.json()
}

const find = (r: GhRelease, suffix: string): File | null => {
  const a = r.assets.find((x) => x.name.endsWith(suffix))
  return a ? { url: a.browser_download_url, mb: Math.round(a.size / 1e6) } : null
}

/** Se a release nova não trouxer um arquivo, o link vai para a página dela, nunca para a versão antiga. */
export function parseReleases(hub: GhRelease, ext: GhRelease): Releases {
  const orPage = (suffix: string): File => find(hub, suffix) ?? { url: hub.html_url, mb: null }
  return {
    hub: {
      version: hub.tag_name,
      page: hub.html_url,
      windows: orPage('-setup.exe'),
      appimage: orPage('.AppImage'),
      deb: orPage('.deb'),
      dmg: find(hub, '.dmg'),
      checksums: find(hub, 'SHA256SUMS.txt')?.url ?? hub.html_url,
    },
    ext: { version: ext.tag_name, zip: find(ext, '.zip')?.url ?? ext.html_url },
  }
}

function cached(): Releases | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { at: number; data: Releases } | null
    return v && Date.now() - v.at < TTL ? v.data : null
  } catch {
    return null
  }
}

let pending: Promise<Releases> | null = null

function load(): Promise<Releases> {
  pending ??= Promise.all([latest('lecheyes/Aiyori-Hub'), latest('lecheyes/aiyori-extension')])
    .then(([hub, ext]) => {
      const data = parseReleases(hub, ext)
      try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data })) } catch { /* sem storage */ }
      return data
    })
    .catch(() => FALLBACK)
  return pending
}

export function useReleases(): Releases {
  const [data, setData] = useState<Releases>(() => cached() ?? FALLBACK)
  useEffect(() => {
    if (cached()) return
    let alive = true
    load().then((d) => { if (alive) setData(d) })
    return () => { alive = false }
  }, [])
  return data
}
