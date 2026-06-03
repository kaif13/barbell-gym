import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FaStar } from 'react-icons/fa6'
import { gymData, imageUrls } from '../data/gymData'

// Uses: --crimson, --brass-pale, --bg-raised
export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)
  const prefersReducedMotion = useReducedMotion()
  const item = gymData.testimonials[current]
  const go = (next) => {
    setDir(next > current ? 1 : -1)
    setCurrent((next + gymData.testimonials.length) % gymData.testimonials.length)
  }

  return (
    <section className="section-pad grain relative overflow-hidden bg-[var(--bg-surface)]">
      <img src={imageUrls.testimonialBg} alt="" loading="lazy" className="gym-img absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[rgba(8,6,8,0.88)]" />
      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="section-label">{gymData.sections.testimonialsLabel}</p>
        <h2 className="display mt-4 text-[clamp(2.75rem,13vw,4rem)] uppercase leading-none md:text-7xl">{gymData.sections.testimonialsTitle}</h2>

        <div className="mt-8 overflow-hidden sm:mt-10">
          <AnimatePresence custom={dir} mode="wait">
            <motion.article
              key={item.name}
              custom={dir}
              initial={prefersReducedMotion ? false : { opacity: 0, x: dir * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: dir * -80 }}
              drag={prefersReducedMotion ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) go(current + 1)
                if (info.offset.x > 50) go(current - 1)
              }}
              className="select-none border-l-[3px] border-[var(--crimson)] bg-[var(--bg-raised)] p-5 sm:p-6 md:p-10"
            >
              <div className="mb-5 flex gap-1 text-[var(--brass-pale)]">
                {Array.from({ length: item.stars }).map((_, i) => <FaStar key={i} size={15} />)}
              </div>
              <p className="quote text-[1.45rem] leading-snug text-[var(--text-bone)] sm:text-2xl md:text-4xl">"{item.text}"</p>
              <div className="mt-7 flex items-end justify-between gap-4">
                <div>
                  <p className="display text-2xl uppercase text-[var(--brass-pale)]">{item.name}</p>
                  <p className="mono mt-1 text-[0.65rem] uppercase tracking-[0.15em] text-[var(--text-ash)]">{item.result}</p>
                </div>
                <span className="bg-[var(--crimson)] px-3 py-1 text-sm text-[var(--text-bone)]">{item.result}</span>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-7 flex justify-center gap-2">
          {gymData.testimonials.map((t, i) => (
            <button key={t.name} onClick={() => go(i)} className={`h-3 w-3 rounded-full border border-[var(--crimson)] ${i === current ? 'bg-[var(--crimson)]' : 'bg-transparent'}`} aria-label={`Show testimonial ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
