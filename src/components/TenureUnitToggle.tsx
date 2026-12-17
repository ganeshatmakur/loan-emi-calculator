import type { TenureUnit } from '../utils/emiCalculator'

interface TenureUnitToggleProps {
  value: TenureUnit
  onChange: (unit: TenureUnit) => void
}

const UNIT_OPTIONS: { value: TenureUnit; label: string }[] = [
  { value: 'years', label: 'Years' },
  { value: 'months', label: 'Months' },
]

export function TenureUnitToggle({ value, onChange }: TenureUnitToggleProps) {
  return (
    <fieldset className="flex shrink-0 items-center gap-1 rounded-xl border border-line bg-background p-1">
      <legend className="sr-only">Tenure unit</legend>
      {UNIT_OPTIONS.map((option) => {
        const isSelected = option.value === value
        return (
          <label
            key={option.value}
            className={`flex h-full cursor-pointer items-center rounded-lg px-3 text-sm font-semibold transition-colors has-focus-visible:ring-2 has-focus-visible:ring-primary ${
              isSelected ? 'bg-surface text-primary shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            <input
              type="radio"
              name="tenure-unit"
              value={option.value}
              checked={isSelected}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        )
      })}
    </fieldset>
  )
}
