export const TABS = ['anime', 'study', 'cinema', 'plugins', 'remote'] as const
export type Tab = (typeof TABS)[number]

/** Âncoras (#cinema, #remote) que abrem uma aba específica da vitrine. */
export const tabFromHash = (hash: string): Tab | null => {
  const id = hash.slice(1)
  return (TABS as readonly string[]).includes(id) ? (id as Tab) : null
}
