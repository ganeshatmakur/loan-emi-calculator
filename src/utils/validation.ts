import { toMonths, type LoanInput, type TenureUnit } from './emiCalculator'

export type LoanField = 'loanAmount' | 'interestRate' | 'tenure'

export interface LoanFormValues {
  loanAmount: string
  interestRate: string
  tenure: string
  tenureUnit: TenureUnit
}

export type LoanFormErrors = Partial<Record<LoanField, string>>

export interface LoanFormValidation {
  errors: LoanFormErrors
  isValid: boolean
  input: LoanInput | null
}

export const LOAN_LIMITS = {
  minAmount: 1_000,
  maxAmount: 1_000_000_000,
  maxAnnualRate: 50,
  maxTenureMonths: 480,
} as const

const AMOUNT_PATTERN = /^\d+(\.\d{1,2})?$/
const RATE_PATTERN = /^(\d+(\.\d{1,4})?|\.\d{1,4})$/
const WHOLE_NUMBER_PATTERN = /^\d+$/

export function stripNumberFormatting(raw: string): string {
  return raw.replace(/[,\s₹%]/g, '')
}

export function validateLoanAmount(raw: string): string | undefined {
  const value = stripNumberFormatting(raw)
  if (value === '') return 'Enter a loan amount.'
  if (value.startsWith('-')) return 'Loan amount cannot be negative.'
  if (!AMOUNT_PATTERN.test(value)) {
    return 'Enter a valid amount using digits only (up to 2 decimal places).'
  }

  const amount = Number(value)
  if (amount === 0) return 'Loan amount must be greater than zero.'
  if (amount < LOAN_LIMITS.minAmount) return 'Minimum loan amount is ₹1,000.'
  if (amount > LOAN_LIMITS.maxAmount) return 'Maximum loan amount is ₹100,00,00,000 (100 crore).'
  return undefined
}

export function validateInterestRate(raw: string): string | undefined {
  const value = stripNumberFormatting(raw)
  if (value === '') return 'Enter an annual interest rate.'
  if (value.startsWith('-')) return 'Interest rate cannot be negative.'
  if (!RATE_PATTERN.test(value)) return 'Enter a valid rate, for example 8.5 (up to 4 decimal places).'
  if (Number(value) > LOAN_LIMITS.maxAnnualRate) {
    return `Interest rate cannot exceed ${LOAN_LIMITS.maxAnnualRate}%.`
  }
  return undefined
}

export function validateTenure(raw: string, unit: TenureUnit): string | undefined {
  const value = raw.trim()
  const unitLabel = unit === 'years' ? 'years' : 'months'
  if (value === '') return 'Enter the loan tenure.'
  if (value.startsWith('-')) return 'Tenure cannot be negative.'
  if (!WHOLE_NUMBER_PATTERN.test(value)) return `Tenure must be a whole number of ${unitLabel}.`

  const tenure = Number(value)
  if (tenure === 0) return `Tenure must be at least 1 ${unit === 'years' ? 'year' : 'month'}.`
  if (toMonths(tenure, unit) > LOAN_LIMITS.maxTenureMonths) {
    return 'Tenure cannot exceed 40 years (480 months).'
  }
  return undefined
}

export function validateLoanForm(values: LoanFormValues): LoanFormValidation {
  const errors: LoanFormErrors = {}

  const loanAmountError = validateLoanAmount(values.loanAmount)
  const interestRateError = validateInterestRate(values.interestRate)
  const tenureError = validateTenure(values.tenure, values.tenureUnit)

  if (loanAmountError) errors.loanAmount = loanAmountError
  if (interestRateError) errors.interestRate = interestRateError
  if (tenureError) errors.tenure = tenureError

  const isValid = Object.keys(errors).length === 0
  const input: LoanInput | null = isValid
    ? {
        principal: Number(stripNumberFormatting(values.loanAmount)),
        annualRate: Number(stripNumberFormatting(values.interestRate)),
        tenureMonths: toMonths(Number(values.tenure.trim()), values.tenureUnit),
      }
    : null

  return { errors, isValid, input }
}
