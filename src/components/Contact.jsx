import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FaCheck, FaClock, FaLocationDot, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import { gymData } from '../data/gymData'

// Uses: --crimson-bright, --brass-pale, --bg-surface
export default function Contact() {
  const [sent, setSent] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const { register, handleSubmit, formState: { errors } } = useForm()
  const fade = (delay = 0) => prefersReducedMotion ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { delay, duration: 0.36, ease: [0.2, 0.8, 0.2, 1] } }

  const onSubmit = (data) => {
    const msg = [
      `Hi ${gymData.name}! I want to book my free session.`,
      `Name: ${data.name}`,
      `WhatsApp: ${data.phone}`,
      data.email ? `Email: ${data.email}` : '',
      `Goal: ${data.goal}`,
      data.message ? `Message: ${data.message}` : '',
    ].filter(Boolean).join('\n')
    setSent(true)
    window.open(`https://wa.me/${gymData.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="section-pad noise relative bg-[var(--bg-surface)]">
      <div className="relative z-10 mx-auto max-w-7xl">
        <p className="section-label">{gymData.sections.contactLabel}</p>
        <motion.h2 {...fade(0.05)} className="display mt-4 max-w-3xl text-[clamp(2.75rem,13vw,4rem)] uppercase leading-none md:text-7xl">{gymData.sections.contactTitle}</motion.h2>
        <p className="body-copy mt-4">{gymData.sections.contactSub}</p>

        <div className="mt-8 grid gap-9 lg:mt-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.form {...fade(0.1)} onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
            <Field label={gymData.contact.labels.name} error={errors.name?.message}>
              <input className="field" placeholder="Rahul Sharma" {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Enter your full name' } })} />
            </Field>
            <Field label={gymData.contact.labels.phone} error={errors.phone?.message}>
              <input className="field" type="tel" inputMode="numeric" placeholder="9876543210" {...register('phone', { required: 'WhatsApp number is required', pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10 digit Indian mobile number' } })} />
            </Field>
            <Field label={`${gymData.contact.labels.email} (optional)`} error={errors.email?.message}>
              <input className="field" type="email" placeholder="name@email.com" {...register('email', { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} />
            </Field>
            <Field label={gymData.contact.labels.goal} error={errors.goal?.message}>
              <select className="field" defaultValue="" {...register('goal', { required: 'Choose your goal' })}>
                <option value="" disabled>Choose one</option>
                {gymData.contact.goals.map((goal) => <option key={goal} value={goal}>{goal}</option>)}
              </select>
            </Field>
            <Field label={gymData.contact.labels.message}>
              <textarea className="field min-h-28 resize-none" placeholder="Tell us what you want to change." {...register('message')} />
            </Field>
            <button type="submit" className="btn-solid w-full text-lg">
              <FaWhatsapp /> {gymData.cta.whatsapp}
            </button>
            <AnimatePresence>
              {sent && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mono flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-[var(--brass-pale)]">
                  <FaCheck className="text-[var(--crimson-bright)]" /> {gymData.contact.success}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>

          <motion.div {...fade(0.18)} className="space-y-5">
            <div className="grid gap-4 md:grid-cols-3">
              <Info icon={FaLocationDot} label={gymData.contact.labels.address} value={gymData.address} />
              <Info icon={FaPhone} label={gymData.contact.labels.call} value={gymData.phone} href={`tel:${gymData.phone}`} />
              <Info icon={FaClock} label={gymData.contact.labels.timings} value={gymData.timings} />
            </div>
            <div className="map-frame h-[280px] overflow-hidden border border-[var(--bg-border)] sm:h-[340px] lg:h-[360px]">
              <iframe src={gymData.mapEmbedUrl} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`${gymData.name} map`} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mono block text-[0.65rem] uppercase tracking-[0.18em] text-[var(--brass-pale)]">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-[var(--crimson-bright)]">{error}</span>}
    </label>
  )
}

function Info({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <Icon className="text-[var(--brass-pale)]" size={18} />
      <span>
        <span className="mono block text-[0.62rem] uppercase tracking-[0.16em] text-[var(--brass-pale)]">{label}</span>
        <span className="body-copy mt-1 block text-sm">{value}</span>
      </span>
    </>
  )
  const cls = 'flex min-h-28 gap-4 border border-[var(--bg-border)] p-4'
  return href ? <a className={cls} href={href}>{content}</a> : <div className={cls}>{content}</div>
}
