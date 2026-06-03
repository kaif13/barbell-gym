import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { gymData, imageUrls } from '../data/gymData'

// Uses: --brass-pale, --bg-raised, --bg-border
export default function Trainers() {
  const [active, setActive] = useState(null)
  const prefersReducedMotion = useReducedMotion()
  const fade = (delay = 0) => prefersReducedMotion ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { delay, duration: 0.36, ease: [0.2, 0.8, 0.2, 1] } }

  return (
    <section id="trainers" className="section-pad bg-[var(--bg-void)]">
      <div className="mx-auto max-w-7xl">
        <p className="section-label">{gymData.sections.trainersLabel}</p>
        <motion.h2 {...fade(0.05)} className="display mt-4 text-[clamp(2.75rem,13vw,4rem)] uppercase leading-none md:text-7xl">{gymData.sections.trainersTitle}</motion.h2>

        <div className="trainer-grid mt-10 grid gap-3 md:gap-5 lg:grid-cols-4">
          {gymData.trainers.map((trainer, i) => (
            <motion.button
              key={trainer.name}
              {...fade(i * 0.08)}
              onClick={() => setActive(active === trainer.name ? null : trainer.name)}
              className="group relative h-64 overflow-hidden border border-[var(--bg-border)] text-left min-[420px]:h-72 md:h-80"
            >
              <img src={imageUrls.trainerBg} alt="" loading="lazy" className="gym-img absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[rgba(8,6,8,0.74)] transition group-hover:bg-[rgba(8,6,8,0.58)]" />
              <div className="relative z-10 flex h-full flex-col justify-end p-4">
                <span className="display mb-auto flex h-20 w-20 items-center justify-center self-center text-5xl text-[var(--brass-pale)]">{trainer.initials}</span>
                <h3 className="display text-[1.55rem] uppercase leading-none sm:text-2xl">{trainer.name}</h3>
                <p className="mono text-[0.65rem] uppercase tracking-[0.16em] text-[var(--brass-pale)]">{trainer.role}</p>
                <span className="mono mt-3 w-max border border-[var(--brass)] bg-[var(--bg-raised)] px-2 py-1 text-[0.62rem] uppercase text-[var(--text-ash)]">{trainer.exp}</span>
              </div>
              <AnimatePresence>
                {(active === trainer.name) && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 flex flex-col justify-end bg-[rgba(8,6,8,0.92)] p-4 lg:hidden">
                    <p className="body-copy text-sm">{trainer.bio}</p>
                    <p className="mono mt-4 text-[0.65rem] uppercase tracking-[0.14em] text-[var(--brass-pale)]">{trainer.speciality}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="absolute inset-0 z-20 hidden translate-y-full bg-[rgba(8,6,8,0.9)] p-5 transition group-hover:translate-y-0 lg:flex lg:flex-col lg:justify-end">
                <p className="body-copy text-sm">{trainer.bio}</p>
                <p className="mono mt-4 text-[0.65rem] uppercase tracking-[0.14em] text-[var(--brass-pale)]">{trainer.speciality}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
