export type TenureUnit = 'months' | 'years'

export interface LoanInput {
  principal: number
  annualRate: number
  tenureMonths: number
}

export interface EmiResult {
  principal: number
  tenureMonths: number
  monthlyEmi: number
  totalInterest: number
  totalPayment: number
}

const MONTHS_PER_YEAR = 12

export function roundToPaise(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function toMonths(tenure: number, unit: TenureUnit): number {
  return unit === 'years' ? tenure * MONTHS_PER_YEAR : tenure
}

/**
 * Reducing-balance EMI: EMI = P × R × (1 + R)^N / ((1 + R)^N − 1),
 * where R is the monthly rate and N the number of monthly installments.
 * At 0% interest the formula is undefined (0/0), so EMI = P / N.
 */
export function calculateEmi({ principal, annualRate, tenureMonths }: LoanInput): EmiResult {
  if (!Number.isFinite(principal) || principal <= 0) {
    throw new RangeError('Principal must be a positive, finite number.')
  }
  if (!Number.isFinite(annualRate) || annualRate < 0) {
    throw new RangeError('Annual interest rate must be a non-negative, finite number.')
  }
  if (!Number.isInteger(tenureMonths) || tenureMonths <= 0) {
    throw new RangeError('Tenure must be a positive whole number of months.')
  }

  const monthlyRate = annualRate / MONTHS_PER_YEAR / 100
  const rawEmi =
    monthlyRate === 0
      ? principal / tenureMonths
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
        (Math.pow(1 + monthlyRate, tenureMonths) - 1)

  const totalPayment = roundToPaise(rawEmi * tenureMonths)
  const totalInterest = Math.max(0, roundToPaise(totalPayment - principal))

  return {
    principal,
    tenureMonths,
    monthlyEmi: roundToPaise(rawEmi),
    totalInterest,
    totalPayment,
  }
}

export interface TenureConversion {
  value: string
  wasRounded: boolean
}

export function convertTenure(value: string, from: TenureUnit, to: TenureUnit): TenureConversion {
  const trimmed = value.trim()
  if (from === to || !/^\d+$/.test(trimmed) || Number(trimmed) === 0) {
    return { value, wasRounded: false }
  }

  const amount = Number(trimmed)
  if (to === 'months') {
    return { value: String(amount * MONTHS_PER_YEAR), wasRounded: false }
  }

  const years = amount / MONTHS_PER_YEAR
  const roundedYears = Math.max(1, Math.round(years))
  return { value: String(roundedYears), wasRounded: roundedYears !== years }
}
