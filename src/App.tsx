import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { CaseStudies } from './components/sections/CaseStudies'
import { Budget } from './components/sections/Budget'
import { Lexique } from './components/sections/Lexique'
import { Contact } from './components/sections/Contact'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <div className="min-h-screen" style={{ background: 'var(--color-bg)', color: 'var(--color-text)' }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <CaseStudies />
          <Budget />
          <Lexique />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
