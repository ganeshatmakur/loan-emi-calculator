import { Calculator } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-surface shadow-sm"
          aria-hidden="true"
        >
          <Calculator className="size-6" strokeWidth={2} />
        </div>
        <div className="flex flex-col gap-0.5">
          <h1 className="font-display text-xl font-bold tracking-tight text-ink text-balance sm:text-2xl">
            Loan EMI Calculator
          </h1>
          <p className="text-sm leading-relaxed text-muted">Calculate your monthly loan payments instantly.</p>
        </div>
      </div>
    </header>
  )
}
