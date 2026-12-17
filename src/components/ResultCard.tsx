import type { LucideIcon } from 'lucide-react'

interface ResultCardProps {
  label: string
  value: string
  description: string
  icon: LucideIcon
  featured?: boolean
}

export function ResultCard({ label, value, description, icon: Icon, featured = false }: ResultCardProps) {
  if (featured) {
    return (
      <div className="flex flex-col gap-4 rounded-2xl bg-primary p-6 text-surface shadow-md sm:p-7">
        <div className="flex items-center gap-2 text-sm font-semibold text-surface/80">
          <Icon className="size-4" aria-hidden="true" />
          <span>{label}</span>
        </div>
        <p className="font-display text-4xl font-extrabold tracking-tight tabular-nums break-all sm:text-5xl">
          {value}
        </p>
        <p className="text-sm leading-relaxed text-surface/80">{description}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-muted">
        <Icon className="size-4" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-ink break-all">{value}</p>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </div>
  )
}
