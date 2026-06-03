import { motion, useReducedMotion } from 'framer-motion'

const plateVariants = {
  initial: { scaleX: 0.82, opacity: 0.55 },
  animate: {
    scaleX: [0.82, 1.12, 0.82],
    opacity: [0.55, 1, 0.55],
    transition: { repeat: Infinity, duration: 1.15, ease: 'easeInOut' },
  },
}

export default function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className="loader-screen noise fixed inset-0 z-[100] grid place-items-center bg-[var(--bg-void)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -20 }}
      transition={{ duration: 0.48, ease: [0.2, 0.8, 0.2, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Loading Barbell Fitness"
    >
      <div className="relative z-10 flex w-[min(82vw,360px)] flex-col items-center gap-7">
        <div className="loader-mark" aria-hidden="true">
          <span className="loader-plate loader-plate-left" />
          <span className="loader-collar" />
          <motion.span className="loader-bar" variants={prefersReducedMotion ? undefined : plateVariants} initial="initial" animate="animate" />
          <span className="loader-collar" />
          <span className="loader-plate loader-plate-right" />
        </div>

        <div className="text-center">
          <p className="display text-2xl uppercase text-[var(--text-bone)] sm:text-3xl">Barbell Fitness</p>
          <p className="mono mt-2 text-[0.62rem] uppercase tracking-[0.22em] text-[var(--brass-pale)]">Forging strength</p>
        </div>

        <div className="loader-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </motion.div>
  )
}
