import { motion, useReducedMotion } from 'framer-motion'
import { FaCheck } from 'react-icons/fa6'
import { gymData } from '../data/gymData'

// Uses: --crimson-bright, --brass-pale, --bg-raised
export default function Pricing() {
  const prefersReducedMotion = useReducedMotion()
  const fade = (delay = 0) => prefersReducedMotion ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { delay, duration: 0.36, ease: [0.2, 0.8, 0.2, 1] } }

  return (
    <section id="pricing" className="section-pad bg-[var(--bg-raised)]">
      <div className="mx-auto max-w-6xl">
        <p className="section-label">{gymData.sections.pricingLabel}</p>
        <motion.h2 {...fade(0.05)} className="display mt-4 max-w-3xl text-[clamp(2.75rem,13vw,4rem)] uppercase leading-none md:text-7xl">{gymData.sections.pricingTitle}</motion.h2>

        <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-3 lg:gap-5">
          {gymData.pricing.map((plan, i) => {
            const waMsg = `Hi ${gymData.name}! I want the ${plan.plan} plan (${plan.price}${plan.period}).`
            return (
              <motion.article key={plan.plan} {...fade(i * 0.08)} className={`relative border bg-[var(--bg-surface)] p-5 sm:p-6 ${plan.popular ? 'border-[var(--crimson-bright)] border-l-[3px]' : 'border-[var(--bg-border)]'}`}>
                {plan.popular && <span className="display absolute right-4 top-4 rotate-12 text-sm text-[var(--crimson-bright)]">BEST VALUE</span>}
                <h3 className="display text-3xl uppercase">{plan.plan}</h3>
                <div className="mono mt-5 text-4xl text-[var(--brass-pale)]">{plan.price}</div>
                <p className="mono mt-1 text-xs uppercase tracking-[0.12em] text-[var(--text-dust)]">{plan.period}</p>
                <ul className="my-7 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-[var(--text-ash)]">
                      <FaCheck className="mt-1 text-[var(--brass-pale)]" size={13} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a className={plan.popular ? 'btn-solid w-full' : 'btn-outline w-full'} href={`https://wa.me/${gymData.whatsapp}?text=${encodeURIComponent(waMsg)}`} target="_blank" rel="noopener noreferrer">
                  {gymData.cta.join}
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
