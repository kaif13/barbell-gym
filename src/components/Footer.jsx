import { FaFacebook, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa6'
import { gymData } from '../data/gymData'

// Uses: --brass-pale, --bg-void, --bg-border
const ids = ['home', 'about', 'programs', 'pricing', 'trainers', 'contact']

export default function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    { icon: FaInstagram, href: gymData.instagram, label: 'Instagram' },
    { icon: FaFacebook, href: gymData.facebook, label: 'Facebook' },
    { icon: FaYoutube, href: gymData.youtube, label: 'YouTube' },
    { icon: FaWhatsapp, href: `https://wa.me/${gymData.whatsapp}?text=${encodeURIComponent(gymData.whatsappMessage)}`, label: 'WhatsApp' },
  ]

  return (
    <footer className="border-t border-[var(--bg-border)] bg-[var(--bg-void)] px-4 py-12 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-[1.3fr_0.7fr_1fr]">
        <div>
          <p className="display text-4xl uppercase text-[var(--brass-pale)]">{gymData.name}</p>
          <p className="quote mt-2 text-lg text-[var(--text-ash)]">{gymData.tagline}</p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-12 w-12 items-center justify-center text-[var(--text-ash)] transition hover:text-[var(--brass-pale)]">
                <Icon size={21} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="section-label">Quick Links</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {gymData.nav.map((item, i) => (
              <a key={item} href={`#${ids[i]}`} className="mono text-xs uppercase tracking-[0.14em] text-[var(--text-ash)] transition hover:text-[var(--text-bone)]">{item}</a>
            ))}
          </div>
        </div>

        <div>
          <p className="section-label">Contact</p>
          <p className="body-copy mt-4 text-sm">{gymData.address}</p>
          <a href={`tel:${gymData.phone}`} className="mono mt-3 block text-sm text-[var(--brass-pale)]">{gymData.phone}</a>
          <p className="mono mt-3 text-xs uppercase tracking-[0.12em] text-[var(--text-dust)]">{gymData.timings}</p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-[var(--bg-border)] pt-5 mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text-dust)] sm:flex-row sm:justify-between">
        <span>© {year} {gymData.name} / All rights reserved</span>
        <span>{gymData.sections.footerNote}</span>
      </div>
    </footer>
  )
}
