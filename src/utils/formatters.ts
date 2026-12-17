const inrWithPaise = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const inrWhole = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const indianGrouping = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export function formatINR(value: number, { withPaise = true } = {}): string {
  if (!Number.isFinite(value)) return '—'
  return (withPaise ? inrWithPaise : inrWhole).format(value)
}

export function formatPercent(value: number, fractionDigits = 1): string {
  if (!Number.isFinite(value)) return '—'
  return `${value.toFixed(fractionDigits)}%`
}

/** Groups a plain numeric string with Indian separators (10,00,000); leaves anything else untouched. */
export function formatIndianDigits(raw: string): string {
  const match = /^(\d+)(\.\d{0,2})?$/.exec(raw)
  if (!match) return raw
  const [, integerPart, decimalPart = ''] = match
  return indianGrouping.format(Number(integerPart)) + decimalPart
}
