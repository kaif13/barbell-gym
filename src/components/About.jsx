import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { FaAppleAlt, FaCar, FaDumbbell, FaSnowflake, FaUserTie, FaWarehouse } from 'react-icons/fa'
import { gymData, imageUrls } from '../data/gymData'

// Uses: --crimson-bright, --brass-pale, --bg-surface
const icons = [FaSnowflake, FaUserTie, FaAppleAlt, FaWarehouse, FaCar, FaDumbbell]

function Counter({ value, active }) {
  const [count, setCount] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const match = String(value).match(/^(\d+)(.*)$/)
  const target = match ? Number(match[1]) : 0
  const suffix = match ? match[2] : ''

  useEffect(() => {
    if (!active || !target) return
    if (prefersReducedMotion) {
      setCount(target)
      return
    }
    let frame = 0
    const total = 42
    const tick = () => {
      frame += 1
      setCount(Math.round((target * frame) / total))
      if (frame < total) requestAnimationFrame(tick)
    }
    tick()
  }, [active, prefersReducedMotion, target])

  return <span>{count}{suffix}</span>
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const prefersReducedMotion = useReducedMotion()
  const fade = (delay = 0) => prefersReducedMotion ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { delay, duration: 0.36, ease: [0.2, 0.8, 0.2, 1] } }

  return (
    <section id="about" className="section-pad noise relative bg-[var(--bg-surface)]">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div {...fade(0)} className="relative order-2 lg:order-1">
          <img src={imageUrls.aboutGym} alt={gymData.sections.aboutTitle} loading="lazy" className="gym-img h-[300px] w-full rotate-[-1deg] object-cover shadow-[5px_5px_0_var(--brass)] sm:h-[360px] lg:h-[600px]" />
          <img src={imageUrls.aboutLifting} alt={gymData.subTagline} loading="lazy" className="gym-img absolute -bottom-8 right-4 hidden h-56 w-72 rotate-[2deg] border border-[var(--bg-border)] object-cover lg:block" />
        </motion.div>

        <div className="relative order-1 lg:order-2">
          <span className="mono absolute -top-8 right-0 text-8xl text-[rgba(232,221,208,0.05)]">02</span>
          <p className="section-label">{gymData.sections.aboutLabel}</p>
          <p className="display pointer-events-none absolute top-8 max-w-full text-[clamp(3.5rem,16vw,6rem)] uppercase leading-none text-[var(--crimson-bright)] opacity-10 md:text-8xl">Since {gymData.established}</p>
          <motion.h2 {...fade(0.08)} className="display relative mt-8 max-w-xl text-[clamp(2.4rem,11vw,3.75rem)] uppercase leading-[1.02] md:text-6xl">{gymData.sections.aboutTitle}</motion.h2>
          <div className="mt-6 space-y-4">
            {gymData.sections.aboutBody.map((para, i) => (
              <motion.p key={para} {...fade(0.12 + i * 0.08)} className="body-copy">{para}</motion.p>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gymData.usp.map((item, i) => {
              const Icon = icons[i]
              return (
                <motion.div key={item} {...fade(i * 0.04)} className="flex min-h-11 items-center gap-2 border border-[var(--bg-border)] px-3 py-2">
                  <Icon className="text-[var(--brass-pale)]" size={15} />
                  <span className="mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--text-ash)]">{item}</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <div ref={ref} className="relative z-10 mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-4 sm:mt-16 md:grid-cols-5">
        {gymData.stats.map((stat) => (
          <div key={stat.label} className="border-l border-[var(--bg-border)] pl-4">
            <p className="mono text-3xl text-[var(--brass-pale)] md:text-4xl"><Counter value={stat.value} active={inView} /></p>
            <p className="mono mt-1 text-[0.65rem] uppercase tracking-[0.14em] text-[var(--text-ash)]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
