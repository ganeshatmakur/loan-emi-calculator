import { describe, expect, it } from 'vitest'
import { calculateEmi, convertTenure, toMonths } from './emiCalculator'

describe('calculateEmi', () => {
  it('Test Case 1: ₹10,00,000 at 8.5% for 20 years ≈ ₹8,678/month', () => {
    const result = calculateEmi({ principal: 1_000_000, annualRate: 8.5, tenureMonths: toMonths(20, 'years') })
    expect(result.monthlyEmi).toBeCloseTo(8678.23, 2)
    expect(result.totalPayment).toBeCloseTo(2_082_775.76, 2)
    expect(result.totalInterest).toBeCloseTo(result.totalPayment - 1_000_000, 2)
  })

  it('Test Case 2: ₹5,00,000 at 0% for 60 months = ₹8,333.33/month', () => {
    const result = calculateEmi({ principal: 500_000, annualRate: 0, tenureMonths: 60 })
    expect(result.monthlyEmi).toBe(8333.33)
    expect(result.totalPayment).toBe(500_000)
    expect(result.totalInterest).toBe(0)
  })

  it('Test Case 3: ₹1,00,000 at 12% for 12 months ≈ ₹8,885/month', () => {
    const result = calculateEmi({ principal: 100_000, annualRate: 12, tenureMonths: 12 })
    expect(result.monthlyEmi).toBeCloseTo(8884.88, 2)
    expect(result.totalInterest).toBeCloseTo(6618.55, 1)
  })

  it('never returns NaN or Infinity for valid input', () => {
    const result = calculateEmi({ principal: 1000, annualRate: 0.0001, tenureMonths: 1 })
    expect(Object.values(result).every(Number.isFinite)).toBe(true)
  })

  it('rejects invalid input instead of producing NaN', () => {
    expect(() => calculateEmi({ principal: 0, annualRate: 8, tenureMonths: 12 })).toThrow(RangeError)
    expect(() => calculateEmi({ principal: 1000, annualRate: -1, tenureMonths: 12 })).toThrow(RangeError)
    expect(() => calculateEmi({ principal: 1000, annualRate: 8, tenureMonths: 0 })).toThrow(RangeError)
    expect(() => calculateEmi({ principal: 1000, annualRate: 8, tenureMonths: 1.5 })).toThrow(RangeError)
  })
})

describe('convertTenure', () => {
  it('converts years to months', () => {
    expect(convertTenure('20', 'years', 'months')).toEqual({ value: '240', wasRounded: false })
  })

  it('converts exact months to years', () => {
    expect(convertTenure('240', 'months', 'years')).toEqual({ value: '20', wasRounded: false })
  })

  it('rounds partial years and flags it', () => {
    expect(convertTenure('18', 'months', 'years')).toEqual({ value: '2', wasRounded: true })
    expect(convertTenure('3', 'months', 'years')).toEqual({ value: '1', wasRounded: true })
  })

  it('leaves invalid values untouched', () => {
    expect(convertTenure('', 'years', 'months').value).toBe('')
    expect(convertTenure('-5', 'years', 'months').value).toBe('-5')
  })
})
