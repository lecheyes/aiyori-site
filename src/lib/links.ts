// URLs das releases publicadas (conferidas com `gh release view` em 26/12/2026).
const REPO = 'https://github.com/lecheyes/Aiyori-Hub'
const EXT_REPO = 'https://github.com/lecheyes/aiyori-extension'
// Reserva: a versão exibida vem da API do GitHub (lib/release.ts).
const VERSION = 'v3.1.0'
const EXT_VERSION = 'v2.2.0'
const REL = `${REPO}/releases/download/${VERSION}`

export const LINKS = {
  repo: REPO,
  release: `${REPO}/releases/tag/${VERSION}`,
  windows: `${REL}/Aiyori.Hub_3.1.0_x64-setup.exe`,
  appimage: `${REL}/Aiyori.Hub_3.1.0_amd64.AppImage`,
  deb: `${REL}/Aiyori.Hub_3.1.0_amd64.deb`,
  checksums: `${REL}/SHA256SUMS.txt`,
  source: `${REPO}#run-from-source`,
  docs: `${REPO}#readme`,
  dockerDocs: `${REPO}/blob/main/docs/DOCKER.md`,
  changelog: `${REPO}/blob/main/CHANGELOG.md`,
  security: `${REPO}/blob/main/SECURITY.md`,
  license: `${REPO}/blob/main/LICENSE`,
  extension: EXT_REPO,
  extensionZip: `${EXT_REPO}/releases/download/${EXT_VERSION}/aiyori-extension-${EXT_VERSION}.zip`,
} as const

export const DOCKER_SNIPPET = `git clone ${REPO}.git
cd Aiyori-Hub
docker compose up -d`

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`
