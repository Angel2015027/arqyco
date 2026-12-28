import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import ScrollProgress from './components/layout/ScrollProgress'
import BeforeAfter from './components/sections/BeforeAfter'
import Clients from './components/sections/Clients'
import Contact from './components/sections/Contact'
import Differentiators from './components/sections/Differentiators'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import Specialties from './components/sections/Specialties'
import Stats from './components/sections/Stats'
import Testimonials from './components/sections/Testimonials'
import Ticket from './components/sections/Ticket'
import QuickQuoteModal from './components/shared/QuickQuoteModal'

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const openQuote = useCallback(() => setQuoteOpen(true), [])
  const closeQuote = useCallback(() => setQuoteOpen(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-abyss font-sans text-white">
        <ScrollProgress />
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,#0A2A48_0%,#111924_55%)]" />
        <div className="relative">
          <Navbar onQuote={openQuote} />
          <main>
            <Hero onQuote={openQuote} />
            <Stats />
            <Clients />
            <Services />
            <Specialties />
            <BeforeAfter />
            <Differentiators />
            <Testimonials />
            <Ticket />
            <Contact onQuote={openQuote} />
          </main>
          <Footer />
        </div>
        <FloatingWhatsApp onClick={openQuote} />
        <QuickQuoteModal open={quoteOpen} onClose={closeQuote} />
      </div>
    </MotionConfig>
  )
}
