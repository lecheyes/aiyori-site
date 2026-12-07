// URLs reais da release publicada (lecheyes/Aiyori-Hub, v1.0.0).
const REPO = 'https://github.com/lecheyes/Aiyori-Hub'
export const VERSION = 'v1.0.0'
const REL = `${REPO}/releases/download/${VERSION}`
export const LINKS = {
  repo: REPO,
  releases: `${REPO}/releases/tag/${VERSION}`,
  download: `${REL}/AiyoriHub-Setup-1.0.0.exe`,
  checksums: `${REL}/SHA256SUMS.txt`,
  docs: `${REPO}#readme`,
  licenses: `${REPO}/tree/main/licenses`,
} as const
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`
