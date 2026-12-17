import { useRef } from 'react'
import { Header } from './components/Header'
import { FIELD_IDS, LoanForm } from './components/LoanForm'
import { ResultsSection } from './components/ResultsSection'
import { useLoanCalculator } from './hooks/useLoanCalculator'
import type { LoanField } from './utils/validation'

const FIELD_ORDER: LoanField[] = ['loanAmount', 'interestRate', 'tenure']

export default function App() {
  const calculator = useLoanCalculator()
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null)

  const handleCalculate = () => {
    const firstInvalidField = FIELD_ORDER.find((field) => calculator.errors[field])
    if (firstInvalidField) {
      document.getElementById(FIELD_IDS[firstInvalidField])?.focus()
      return
    }
    resultsHeadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    resultsHeadingRef.current?.focus({ preventScroll: true })
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto grid w-full max-w-6xl flex-1 items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-8 lg:py-12">
        <LoanForm
          values={calculator.values}
          errors={calculator.errors}
          tenureMonths={calculator.tenureMonths}
          tenureNotice={calculator.tenureNotice}
          onFieldChange={calculator.updateField}
          onTenureUnitChange={calculator.changeTenureUnit}
          onCalculate={handleCalculate}
          onReset={calculator.reset}
        />
        <ResultsSection ref={resultsHeadingRef} result={calculator.result} />
      </main>
      <footer className="border-t border-line bg-surface">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm leading-relaxed text-muted sm:px-6 lg:px-8">
          Calculated using the reducing-balance method. Figures are indicative and may differ from your
          lender&apos;s final schedule.
        </p>
      </footer>
    </div>
  )
}
