import { forwardRef } from 'react'
import { AlertCircle, CalendarClock, Percent, Wallet } from 'lucide-react'
import { LoanBreakdown } from './LoanBreakdown'
import { ResultCard } from './ResultCard'
import type { EmiResult } from '../utils/emiCalculator'
import { formatINR } from '../utils/formatters'

interface ResultsSectionProps {
  result: EmiResult | null
}

export const ResultsSection = forwardRef<HTMLHeadingElement, ResultsSectionProps>(function ResultsSection(
  { result },
  headingRef,
) {
  return (
    <section aria-labelledby="results-heading" className="flex flex-col gap-4">
      <h2
        id="results-heading"
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-lg font-bold text-ink outline-none"
      >
        Your repayment summary
      </h2>

      <div aria-live="polite" className="flex flex-col gap-4">
        {result ? (
          <>
            <ResultCard
              featured
              icon={CalendarClock}
              label="Monthly EMI"
              value={formatINR(result.monthlyEmi)}
              description={`Payable every month for ${result.tenureMonths} month${result.tenureMonths === 1 ? '' : 's'}.`}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <ResultCard
                icon={Percent}
                label="Total interest payable"
                value={formatINR(result.totalInterest)}
                description="Cost of borrowing over the full tenure."
              />
              <ResultCard
                icon={Wallet}
                label="Total payment"
                value={formatINR(result.totalPayment)}
                description={`Principal ${formatINR(result.principal, { withPaise: false })} + interest.`}
              />
            </div>
            <LoanBreakdown principal={result.principal} totalInterest={result.totalInterest} />
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center">
            <div className="flex size-11 items-center justify-center rounded-full bg-danger/10 text-danger">
              <AlertCircle className="size-5" aria-hidden="true" />
            </div>
            <p className="font-semibold text-ink">Fix the highlighted fields to see your EMI</p>
            <p className="max-w-sm text-sm leading-relaxed text-muted text-pretty">
              Results are only calculated from valid loan details.
            </p>
          </div>
        )}
      </div>
    </section>
  )
})
