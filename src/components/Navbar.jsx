import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { gymData } from '../data/gymData'

// Uses: --brass-pale, --bg-void, --bg-border
const ids = ['home', 'about', 'programs', 'pricing', 'trainers', 'contact']

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const link = (label, index, extra = '') => (
    <button
      key={label}
      onClick={() => {
        setOpen(false)
        scrollTo(ids[index])
      }}
      className={`min-h-11 px-2 mono text-xs uppercase tracking-[0.18em] text-[var(--text-ash)] transition hover:text-[var(--text-bone)] ${extra}`}
    >
      {label}
    </button>
  )

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-[80] h-14 md:h-[68px] transition ${scrolled || open ? 'border-b border-[var(--bg-border)] bg-[rgba(8,6,8,0.88)] backdrop-blur-md' : ''}`}>
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-8">
        <button type="button" onClick={() => scrollTo('home')} className="display text-xl text-[var(--brass-pale)] md:text-2xl">
          {gymData.name}
        </button>

        <div className="hidden items-center gap-4 md:flex">
          {gymData.nav.map((item, i) => link(item, i))}
          <button onClick={() => scrollTo('contact')} className="btn-outline px-4 py-2 text-sm">
            {gymData.cta.join}
          </button>
        </div>

        <button
          className="relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-1 border border-[rgba(212,168,83,0.34)] bg-[rgba(15,12,13,0.86)] md:hidden"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span className={`h-px w-7 bg-[var(--brass-pale)] transition ${open ? 'translate-y-1 rotate-45' : ''}`} />
          <span className={`h-px w-7 bg-[var(--brass-pale)] transition ${open ? 'opacity-0' : ''}`} />
          <span className={`h-px w-7 bg-[var(--brass-pale)] transition ${open ? '-translate-y-1 -rotate-45' : ''}`} />
        </button>
      </nav>
    </header>

    <AnimatePresence>
      {open && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
          className="mobile-menu-panel noise fixed inset-0 z-[60] px-5 pt-24 md:hidden"
        >
          <div className="flex flex-col items-start">
            {gymData.nav.map((item, i) => (
              <motion.button
                key={item}
                type="button"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => {
                  setOpen(false)
                  scrollTo(ids[i])
                }}
                className="display min-h-[54px] text-left text-[clamp(2.7rem,14vw,4rem)] uppercase leading-none text-[var(--text-bone)]"
              >
                {item}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  )
}
