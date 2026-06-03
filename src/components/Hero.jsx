import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gymData, imageUrls } from '../data/gymData'

const DumbbellScene = lazy(() => import('./DumbbellScene'))

// Uses: --crimson, --brass-pale, --bg-void
export default function Hero() {
  const [show3d, setShow3d] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const check = () => setShow3d(window.innerWidth > 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const anim = (delay = 0) =>
    prefersReducedMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.48, ease: [0.2, 0.8, 0.2, 1] } }

  return (
    <section id="home" className="grain relative min-h-svh overflow-hidden bg-[var(--bg-void)]">
      <img src={imageUrls.heroBg} alt="" fetchPriority="high" loading="eager" className="gym-img absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[rgba(8,6,8,0.72)]" />

      <div className="relative z-10 mx-auto grid min-h-svh max-w-7xl items-center px-4 pb-24 pt-20 sm:pb-20 md:px-8 md:pt-24 lg:grid-cols-[1fr_0.78fr] lg:px-12">
        <div className="max-w-full">
          <motion.p {...anim(0.22)} className="mono mb-5 max-w-[32ch] text-[0.62rem] uppercase tracking-[0.16em] text-[var(--brass-pale)] sm:text-[0.68rem] sm:tracking-[0.2em]">
            EST. {gymData.established} / {gymData.location}
          </motion.p>

          <h1 className="display hero-title max-w-[9ch] uppercase leading-[0.95] text-[var(--text-bone)] sm:text-7xl lg:text-[7rem]">
            {['FORGE YOUR', 'BODY.'].map((word, i) => (
              <motion.span key={word} {...anim(0.34 + i * 0.12)} className={`block ${i === 1 ? 'relative w-max' : ''}`}>
                {word}
                {i === 1 && <span className="absolute -bottom-1 left-0 h-px w-full bg-[var(--crimson-bright)]" />}
              </motion.span>
            ))}
          </h1>

          <motion.div {...(prefersReducedMotion ? {} : { initial: { width: 0 }, animate: { width: 40 }, transition: { delay: 0.52, duration: 0.45 } })} className="mt-6 h-px bg-[var(--brass)]" />
          <motion.p {...anim(0.62)} className="body-copy mt-5 max-w-sm text-base sm:text-lg">{gymData.heroCopy}</motion.p>

          <motion.div {...anim(0.72)} className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-solid">{gymData.cta.trial}</a>
            <a href="#programs" className="btn-outline">{gymData.cta.programs}</a>
          </motion.div>
        </div>

        <div className="relative hidden min-h-[620px] lg:block">
          <motion.div initial={prefersReducedMotion ? false : { opacity: 0, rotate: -5, x: 60 }} animate={{ opacity: 1, rotate: -2, x: 0 }} transition={{ delay: 0.65, duration: 0.7 }} className="grain absolute right-5 top-28 h-[470px] w-[330px] border border-[var(--bg-border)] shadow-[8px_8px_0_var(--brass)]">
            <img src={imageUrls.heroPerson} alt={gymData.tagline} loading="lazy" className="gym-img h-full w-full object-cover" />
          </motion.div>
          {show3d && (
            <div className="absolute -right-14 bottom-16 h-56 w-56">
              <Suspense fallback={null}>
                <DumbbellScene />
              </Suspense>
            </div>
          )}
        </div>
      </div>

      <motion.div animate={prefersReducedMotion ? {} : { height: [28, 48, 28] }} transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }} className="absolute bottom-5 left-4 z-10 hidden sm:block md:left-8">
        <span className="mono block text-[0.62rem] tracking-[0.2em] text-[var(--text-ash)]">SCROLL</span>
        <span className="mt-2 block w-px bg-[var(--brass-pale)]" style={{ height: 48 }} />
      </motion.div>
    </section>
  )
}
