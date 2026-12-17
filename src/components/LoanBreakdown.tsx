import { formatINR, formatPercent } from '../utils/formatters'

interface LoanBreakdownProps {
  principal: number
  totalInterest: number
}

const RADIUS = 42
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function LoanBreakdown({ principal, totalInterest }: LoanBreakdownProps) {
  const total = principal + totalInterest
  const principalShare = total > 0 ? (principal / total) * 100 : 0
  const interestShare = 100 - principalShare
  const principalArc = (principalShare / 100) * CIRCUMFERENCE

  const segments = [
    { label: 'Principal amount', value: principal, share: principalShare, swatch: 'bg-primary' },
    { label: 'Total interest', value: totalInterest, share: interestShare, swatch: 'bg-accent' },
  ]

  return (
    <section
      aria-labelledby="breakdown-heading"
      className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6"
    >
      <h3 id="breakdown-heading" className="font-display text-base font-bold text-ink">
        Principal vs. interest
      </h3>

      <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
        <figure className="relative size-40 shrink-0">
          <svg
            viewBox="0 0 100 100"
            className="size-full -rotate-90"
            role="img"
            aria-label={`Principal is ${formatPercent(principalShare)} and interest is ${formatPercent(interestShare)} of the total payment.`}
          >
            <circle cx="50" cy="50" r={RADIUS} fill="none" strokeWidth="12" className="stroke-accent" />
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              strokeWidth="12"
              strokeDasharray={`${principalArc} ${CIRCUMFERENCE}`}
              className="stroke-primary transition-[stroke-dasharray] duration-500 ease-out"
            />
          </svg>
          <figcaption className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden="true">
            <span className="font-display text-2xl font-bold tabular-nums text-ink">{formatPercent(interestShare)}</span>
            <span className="text-xs font-medium text-muted">interest</span>
          </figcaption>
        </figure>

        <dl className="flex w-full flex-col gap-4">
          {segments.map((segment) => (
            <div key={segment.label} className="flex items-start justify-between gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
              <dt className="flex items-center gap-2.5 text-sm font-medium text-muted">
                <span className={`size-3 shrink-0 rounded-full ${segment.swatch}`} aria-hidden="true" />
                {segment.label}
              </dt>
              <dd className="flex flex-col items-end gap-0.5 text-right">
                <span className="font-display font-bold tabular-nums text-ink">{formatINR(segment.value)}</span>
                <span className="text-xs tabular-nums text-muted">{formatPercent(segment.share)}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
