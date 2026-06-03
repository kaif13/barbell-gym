import { gymData } from '../data/gymData'

// Uses: --brass-pale, --bg-raised, --bg-border
export default function StatsTicker() {
  const stats = [...gymData.stats, ...gymData.stats]

  return (
    <div className="relative overflow-hidden border-y border-[var(--bg-border)] bg-[var(--bg-raised)] py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="ticker-track gap-10">
        {stats.map((stat, i) => (
          <span key={`${stat.label}-${i}`} className="mono flex shrink-0 items-center gap-5 text-sm uppercase tracking-[0.12em] text-[var(--brass-pale)]">
            <span>{stat.value} {stat.label}</span>
            <span className="text-[var(--text-dust)]">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
