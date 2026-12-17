import { describe, expect, it } from 'vitest'
import { validateInterestRate, validateLoanAmount, validateLoanForm, validateTenure } from './validation'

describe('validateLoanAmount', () => {
  it('accepts valid amounts, including Indian-formatted input', () => {
    expect(validateLoanAmount('1000')).toBeUndefined()
    expect(validateLoanAmount('10,00,000')).toBeUndefined()
    expect(validateLoanAmount('2500.50')).toBeUndefined()
  })

  it.each([
    ['', 'Enter a loan amount.'],
    ['-5000', 'Loan amount cannot be negative.'],
    ['0', 'Loan amount must be greater than zero.'],
    ['999', 'Minimum loan amount is ₹1,000.'],
  ])('rejects %j', (input, message) => {
    expect(validateLoanAmount(input)).toBe(message)
  })

  it.each(['abc', '12.5.5', '1e6', '100.999', '.'])('rejects malformed value %j', (input) => {
    expect(validateLoanAmount(input)).toMatch(/valid amount/)
  })
})

describe('validateInterestRate', () => {
  it('accepts zero and decimal rates', () => {
    expect(validateInterestRate('0')).toBeUndefined()
    expect(validateInterestRate('8.5')).toBeUndefined()
    expect(validateInterestRate('.75')).toBeUndefined()
  })

  it('rejects empty, negative, malformed and excessive rates', () => {
    expect(validateInterestRate('')).toMatch(/Enter/)
    expect(validateInterestRate('-1')).toMatch(/negative/)
    expect(validateInterestRate('8..5')).toMatch(/valid rate/)
    expect(validateInterestRate('8.')).toMatch(/valid rate/)
    expect(validateInterestRate('51')).toMatch(/exceed/)
  })
})

describe('validateTenure', () => {
  it('accepts positive whole numbers', () => {
    expect(validateTenure('20', 'years')).toBeUndefined()
    expect(validateTenure('60', 'months')).toBeUndefined()
  })

  it('rejects empty, zero, negative, fractional and excessive tenure', () => {
    expect(validateTenure('', 'years')).toMatch(/Enter/)
    expect(validateTenure('0', 'months')).toMatch(/at least 1 month/)
    expect(validateTenure('-3', 'years')).toMatch(/negative/)
    expect(validateTenure('1.5', 'years')).toMatch(/whole number/)
    expect(validateTenure('41', 'years')).toMatch(/exceed/)
    expect(validateTenure('481', 'months')).toMatch(/exceed/)
  })
})

describe('validateLoanForm', () => {
  it('produces a loan input with tenure converted to months', () => {
    const result = validateLoanForm({ loanAmount: '1000000', interestRate: '8.5', tenure: '20', tenureUnit: 'years' })
    expect(result.isValid).toBe(true)
    expect(result.input).toEqual({ principal: 1_000_000, annualRate: 8.5, tenureMonths: 240 })
  })

  it('returns no input when any field is invalid', () => {
    const result = validateLoanForm({ loanAmount: '', interestRate: '-2', tenure: '0', tenureUnit: 'months' })
    expect(result.isValid).toBe(false)
    expect(result.input).toBeNull()
    expect(Object.keys(result.errors)).toEqual(['loanAmount', 'interestRate', 'tenure'])
  })
})
