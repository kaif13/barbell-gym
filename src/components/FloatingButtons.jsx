import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FaChevronUp, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import { gymData } from '../data/gymData'

// Uses: --crimson, --brass-pale, --bg-raised
export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)
  const [bottom, setBottom] = useState(24)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300)
    const onViewport = () => {
      if (!window.visualViewport) return
      const offset = Math.max(24, window.innerHeight - window.visualViewport.height + 24)
      setBottom(offset)
    }
    onScroll()
    onViewport()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.visualViewport?.addEventListener('resize', onViewport)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.visualViewport?.removeEventListener('resize', onViewport)
    }
  }, [])

  return (
    <div className="floating-actions fixed right-4 z-50 flex flex-col items-center gap-[10px] transition-transform duration-200" style={{ bottom }}>
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex h-11 w-11 items-center justify-center border border-[var(--bg-border)] bg-[var(--bg-raised)] text-[var(--brass-pale)]"
            aria-label="Scroll to top"
          >
            <FaChevronUp />
          </motion.button>
        )}
      </AnimatePresence>
      <a href={`tel:${gymData.phone}`} className="call-pulse-ring flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[var(--crimson)] text-[var(--text-bone)]" aria-label={`Call ${gymData.name}`}>
        <FaPhone size={20} />
      </a>
      <a href={`https://wa.me/${gymData.whatsapp}?text=${encodeURIComponent(gymData.whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="wa-pulse-ring flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#1a5c2e] text-[var(--text-bone)]" aria-label="Chat on WhatsApp">
        <FaWhatsapp size={26} />
      </a>
    </div>
  )
}
