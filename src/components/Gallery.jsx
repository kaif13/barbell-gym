import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FaXmark } from 'react-icons/fa6'
import { gymData, imageUrls } from '../data/gymData'

// Uses: --brass-pale, --bg-border, --bg-void
export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)
  const prefersReducedMotion = useReducedMotion()
  const areas = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i']

  return (
    <section className="section-pad gallery-section bg-[var(--bg-raised)]">
      <div className="mx-auto w-full max-w-[1680px]">
        <p className="section-label">{gymData.sections.galleryLabel}</p>
        <h2 className="display mt-4 text-[clamp(2.75rem,13vw,4rem)] uppercase leading-none md:text-7xl">{gymData.sections.galleryTitle}</h2>

        <div className="gallery-grid mt-8 grid auto-rows-[132px] gap-2 sm:auto-rows-[160px] md:mt-10 md:auto-rows-[220px] md:gap-3 lg:auto-rows-[250px] xl:auto-rows-[290px]">
          {imageUrls.gallery.map((src, i) => (
            <motion.button
              key={src}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.06, duration: 0.52, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={() => setLightbox(src)}
              className="grain relative overflow-hidden border border-[var(--bg-border)]"
              style={{ gridArea: areas[i] }}
              aria-label={`Open gallery image ${i + 1}`}
            >
              <img src={src} alt={`${gymData.name} floor ${i + 1}`} loading="lazy" className="gym-img h-full w-full object-cover transition duration-300 hover:scale-[1.03]" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-[rgba(8,6,8,0.94)] p-4" onClick={() => setLightbox(null)}>
            <button className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center border border-[var(--bg-border)] bg-[var(--bg-raised)] text-[var(--brass-pale)]" onClick={() => setLightbox(null)} aria-label="Close gallery">
              <FaXmark size={22} />
            </button>
            <img src={lightbox} alt={gymData.sections.galleryTitle} className="gym-img max-h-[84svh] w-full max-w-5xl object-contain" onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
