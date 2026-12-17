import { useCallback, useMemo, useState } from 'react'
import { calculateEmi, convertTenure, type EmiResult, type TenureUnit } from '../utils/emiCalculator'
import { validateLoanForm, type LoanField, type LoanFormValues } from '../utils/validation'

export const DEFAULT_LOAN_VALUES: LoanFormValues = {
  loanAmount: '1000000',
  interestRate: '8.5',
  tenure: '20',
  tenureUnit: 'years',
}

export function useLoanCalculator() {
  const [values, setValues] = useState<LoanFormValues>(DEFAULT_LOAN_VALUES)
  const [tenureNotice, setTenureNotice] = useState<string | null>(null)

  const validation = useMemo(() => validateLoanForm(values), [values])

  const result = useMemo<EmiResult | null>(
    () => (validation.input ? calculateEmi(validation.input) : null),
    [validation.input],
  )

  const updateField = useCallback((field: LoanField, value: string) => {
    if (field === 'tenure') setTenureNotice(null)
    setValues((current) => ({ ...current, [field]: value }))
  }, [])

  const changeTenureUnit = useCallback((nextUnit: TenureUnit) => {
    setValues((current) => {
      if (current.tenureUnit === nextUnit) return current
      const conversion = convertTenure(current.tenure, current.tenureUnit, nextUnit)
      setTenureNotice(
        conversion.wasRounded
          ? `${current.tenure} months isn't a whole number of years, so it was rounded to ${conversion.value}.`
          : null,
      )
      return { ...current, tenure: conversion.value, tenureUnit: nextUnit }
    })
  }, [])

  const reset = useCallback(() => {
    setValues(DEFAULT_LOAN_VALUES)
    setTenureNotice(null)
  }, [])

  return {
    values,
    errors: validation.errors,
    isValid: validation.isValid,
    tenureMonths: validation.input?.tenureMonths ?? null,
    result,
    tenureNotice,
    updateField,
    changeTenureUnit,
    reset,
  }
}
