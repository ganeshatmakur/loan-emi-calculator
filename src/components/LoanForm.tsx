import type { FormEvent } from 'react'
import { Calculator, RotateCcw } from 'lucide-react'
import { NumberField } from './NumberField'
import { TenureUnitToggle } from './TenureUnitToggle'
import type { TenureUnit } from '../utils/emiCalculator'
import { formatIndianDigits } from '../utils/formatters'
import { stripNumberFormatting, type LoanField, type LoanFormErrors, type LoanFormValues } from '../utils/validation'

export const FIELD_IDS: Record<LoanField, string> = {
  loanAmount: 'loan-amount',
  interestRate: 'interest-rate',
  tenure: 'loan-tenure',
}

interface LoanFormProps {
  values: LoanFormValues
  errors: LoanFormErrors
  tenureMonths: number | null
  tenureNotice: string | null
  onFieldChange: (field: LoanField, value: string) => void
  onTenureUnitChange: (unit: TenureUnit) => void
  onCalculate: () => void
  onReset: () => void
}

export function LoanForm({
  values,
  errors,
  tenureMonths,
  tenureNotice,
  onFieldChange,
  onTenureUnitChange,
  onCalculate,
  onReset,
}: LoanFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onCalculate()
  }

  const tenureHint =
    tenureNotice ??
    (tenureMonths !== null ? `${tenureMonths} monthly installment${tenureMonths === 1 ? '' : 's'}` : undefined)

  return (
    <section
      aria-labelledby="loan-details-heading"
      className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-col gap-1">
        <h2 id="loan-details-heading" className="font-display text-lg font-bold text-ink">
          Loan details
        </h2>
        <p className="text-sm leading-relaxed text-muted">Results update as you type.</p>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
        <NumberField
          id={FIELD_IDS.loanAmount}
          label="Loan amount"
          prefix="₹"
          value={values.loanAmount}
          onChange={(value) => onFieldChange('loanAmount', value)}
          sanitize={(raw) => stripNumberFormatting(raw)}
          formatWhenIdle={formatIndianDigits}
          error={errors.loanAmount}
          hint="Minimum ₹1,000"
        />

        <NumberField
          id={FIELD_IDS.interestRate}
          label="Annual interest rate"
          suffix="%"
          value={values.interestRate}
          onChange={(value) => onFieldChange('interestRate', value)}
          error={errors.interestRate}
          hint="Decimals allowed. Use 0 for an interest-free loan."
        />

        <NumberField
          id={FIELD_IDS.tenure}
          label={`Loan tenure (${values.tenureUnit})`}
          inputMode="numeric"
          value={values.tenure}
          onChange={(value) => onFieldChange('tenure', value)}
          error={errors.tenure}
          hint={tenureHint}
          trailing={<TenureUnitToggle value={values.tenureUnit} onChange={onTenureUnitChange} />}
        />

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <button
            type="submit"
            className="inline-flex h-12 w-full items-center sm:flex-1 justify-center gap-2 rounded-xl bg-primary px-5 font-semibold text-surface shadow-sm transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
          >
            <Calculator className="size-5" aria-hidden="true" />
            Calculate EMI
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 font-semibold text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </form>
    </section>
  )
}
