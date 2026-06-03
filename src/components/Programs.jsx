import { motion, useReducedMotion } from 'framer-motion'
import { gymData, imageUrls } from '../data/gymData'

// Uses: --crimson, --brass-pale, --bg-void
export default function Programs() {
  const prefersReducedMotion = useReducedMotion()
  const fade = (delay = 0) => prefersReducedMotion ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { delay, duration: 0.36, ease: [0.2, 0.8, 0.2, 1] } }

  return (
    <section id="programs" className="section-pad bg-[var(--bg-void)]">
      <div className="mx-auto max-w-7xl">
        <p className="section-label">{gymData.sections.programsLabel}</p>
        <motion.h2 {...fade(0.05)} className="display mt-4 text-[clamp(2.75rem,13vw,4rem)] uppercase leading-none md:text-7xl">{gymData.sections.programsTitle}</motion.h2>
        <p className="mono mt-5 text-xs uppercase tracking-[0.18em] text-[var(--text-dust)] lg:hidden">swipe -&gt;</p>

        <div className="snap-scroll-x -mx-4 mt-8 flex gap-4 px-4 pb-2 lg:hidden">
          {gymData.programs.map((program, i) => (
            <ProgramCard key={program.title} program={program} index={i} compact />
          ))}
        </div>

        <div className="mt-10 hidden grid-cols-3 auto-rows-[260px] gap-5 lg:grid">
          {gymData.programs.map((program, i) => (
            <ProgramCard key={program.title} program={program} index={i} tall={i === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProgramCard({ program, index, compact, tall }) {
  const image = imageUrls.programs[index % imageUrls.programs.length]
  const waMsg = `Hi ${gymData.name}! I am interested in ${program.title}. Please share details.`
  return (
    <a
      href={`https://wa.me/${gymData.whatsapp}?text=${encodeURIComponent(waMsg)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`group snap-child relative isolate overflow-hidden border border-[var(--bg-border)] ${compact ? 'program-card-mobile h-[360px] shrink-0 sm:h-[380px]' : tall ? 'col-span-2 row-span-2' : ''}`}
    >
      <img src={image} alt={program.title} loading="lazy" className="gym-img absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:brightness-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,6,8,0.94)] via-[rgba(8,6,8,0.42)] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
        <h3 className="display text-[1.65rem] uppercase leading-none text-[var(--text-bone)] transition group-hover:-translate-y-2 sm:text-3xl">{program.title}</h3>
        <p className="body-copy mt-3 max-w-md text-sm">{program.desc}</p>
        <span className="mono mt-5 inline-block text-xs uppercase tracking-[0.16em] text-[var(--brass-pale)] opacity-100 lg:opacity-0 lg:transition lg:group-hover:opacity-100">{gymData.cta.enquire}</span>
      </div>
    </a>
  )
}
