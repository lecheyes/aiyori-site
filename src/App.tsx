import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { DualSubtitle } from './components/DualSubtitle'
import { Showcase } from './components/Showcase'
import { Bento } from './components/Bento'
import { Ecosystem } from './components/Ecosystem'
import { DownloadSection } from './components/Download'
import { Footer } from './components/Footer'
import { Disclaimer } from './components/Disclaimer'
import { tabFromHash, type Tab } from './lib/showcase'

export default function App() {
  const [tab, setTab] = useState<Tab>(() => tabFromHash(window.location.hash) ?? 'anime')

  useEffect(() => {
    const sync = () => {
      const next = tabFromHash(window.location.hash)
      if (next) setTab(next)
    }
    window.addEventListener('hashchange', sync)
    // O conteúdo só existe depois do React montar: refaz o salto da âncora inicial.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return (
    <div className="relative">
      <div className="page-glow" aria-hidden="true" />
      <Navbar onTab={setTab} />
      <main>
        <Hero />
        <DualSubtitle />
        <Showcase tab={tab} onTab={setTab} />
        <Bento />
        <Ecosystem />
        <DownloadSection />
        <Disclaimer />
      </main>
      <Footer />
    </div>
  )
}
