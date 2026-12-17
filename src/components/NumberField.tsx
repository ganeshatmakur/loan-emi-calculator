import { useState, type ReactNode } from 'react'

interface NumberFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: ReactNode
  prefix?: string
  suffix?: string
  trailing?: ReactNode
  inputMode?: 'decimal' | 'numeric'
  sanitize?: (raw: string) => string
  formatWhenIdle?: (value: string) => string
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  prefix,
  suffix,
  trailing,
  inputMode = 'decimal',
  sanitize,
  formatWhenIdle,
}: NumberFieldProps) {
  const [isFocused, setIsFocused] = useState(false)
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint && !error ? hintId : null].filter(Boolean).join(' ') || undefined
  const displayValue = !isFocused && formatWhenIdle ? formatWhenIdle(value) : value

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <div className="flex items-stretch gap-2">
        <div
          className={`flex min-w-0 flex-1 items-center rounded-xl border bg-surface transition-colors focus-within:ring-4 ${
            error
              ? 'border-danger focus-within:ring-danger/15'
              : 'border-line hover:border-muted/50 focus-within:border-primary focus-within:ring-primary/15'
          }`}
        >
          {prefix && (
            <span className="pl-4 font-medium text-muted" aria-hidden="true">
              {prefix}
            </span>
          )}
          <input
            id={id}
            name={id}
            type="text"
            inputMode={inputMode}
            autoComplete="off"
            value={displayValue}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(event) => onChange(sanitize ? sanitize(event.target.value) : event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={`h-12 w-full min-w-0 bg-transparent font-display text-lg font-semibold tabular-nums text-ink outline-none placeholder:text-muted ${
              prefix ? 'pl-2' : 'pl-4'
            } ${suffix ? 'pr-2' : 'pr-4'}`}
          />
          {suffix && (
            <span className="pr-4 font-medium text-muted" aria-hidden="true">
              {suffix}
            </span>
          )}
        </div>
        {trailing}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-sm leading-relaxed text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="text-sm leading-relaxed text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
