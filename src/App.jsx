import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsTicker from './components/StatsTicker'
import About from './components/About'
import Programs from './components/Programs'
import Pricing from './components/Pricing'
import Trainers from './components/Trainers'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import LoadingScreen from './components/LoadingScreen'

function RevealSection({ children, delay = 0 }) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return children
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  if (prefersReducedMotion) {
    return null
  }

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), prefersReducedMotion ? 250 : 1450)
    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion])

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-void)] text-[var(--text-bone)]">
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        aria-hidden={loading}
      >
        <ScrollProgress />
        <Navbar />
        <Hero />
        <RevealSection>
          <StatsTicker />
        </RevealSection>
        <RevealSection>
          <About />
        </RevealSection>
        <RevealSection>
          <Programs />
        </RevealSection>
        <RevealSection>
          <Pricing />
        </RevealSection>
        <RevealSection>
          <Trainers />
        </RevealSection>
        <RevealSection>
          <Testimonials />
        </RevealSection>
        <RevealSection>
          <Gallery />
        </RevealSection>
        <RevealSection>
          <Contact />
        </RevealSection>
        <Footer />
        <FloatingButtons />
      </motion.div>
    </div>
  )
}
