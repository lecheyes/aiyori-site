import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Features } from './components/Features'
import { Ecosystem } from './components/Ecosystem'
import { Security } from './components/Security'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="relative">
      <div className="page-glow" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Ecosystem />
        <Security />
      </main>
      <Footer />
    </div>
  )
}
