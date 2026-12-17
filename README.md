# Loan EMI Calculator

A responsive web app that calculates the **monthly EMI**, **total interest payable**, and **total payment** for a loan using the standard reducing-balance method. Built for the Credit Samadhaan assessment.

## Features

- Real-time EMI calculation that updates as you type
- Loan amount input with Indian digit grouping (₹10,00,000)
- Decimal interest rates, including 0% (interest-free) loans
- Tenure in **years or months**, with automatic conversion when you switch units
- Inline validation with clear, field-specific error messages
- Results are only shown for valid input, so you never see `NaN` or `Infinity`
- Principal-vs-interest donut chart with percentage split
- INR currency formatting (`en-IN`), rounded to 2 decimal places
- **Calculate EMI** button that checks the form, focuses the first invalid field, or scrolls to the results
- **Reset** button that restores the default example values
- Accessible: labelled inputs, `aria-invalid` and `aria-describedby`, live-region results, keyboard-operable unit toggle
- Mobile-first layout: one column on phones, two columns on desktop

## Technology stack

| Layer      | Choice                                 |
| ---------- | -------------------------------------- |
| Build tool | Vite 7                                 |
| UI         | React 19 + TypeScript (strict)         |
| Styling    | Tailwind CSS v4 (`@tailwindcss/vite`)  |
| Icons      | lucide-react                           |
| Tests      | Vitest                                 |

## EMI calculation formula

```
EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
```

- **P**: principal (loan amount)
- **R**: monthly interest rate = annual rate ÷ 12 ÷ 100
- **N**: tenure in months (years × 12)

Derived values:

- **Total payment** = EMI × N
- **Total interest** = Total payment − P

When the rate is **0%**, the formula becomes 0/0, so the app uses `EMI = P / N`. Values are rounded to the nearest paisa only after the calculation, which keeps rounding errors out of the totals.

## Example calculations

| Loan amount | Rate  | Tenure    | Monthly EMI | Total interest | Total payment |
| ----------- | ----- | --------- | ----------- | -------------- | ------------- |
| ₹10,00,000  | 8.5%  | 20 years  | ₹8,678.23   | ₹10,82,775.76  | ₹20,82,775.76 |
| ₹1,00,000   | 12%   | 12 months | ₹8,884.88   | ₹6,618.55      | ₹1,06,618.55  |
| ₹5,00,000   | 0%    | 60 months | ₹8,333.33   | ₹0.00          | ₹5,00,000.00  |

These scenarios are covered by automated tests in `src/utils/emiCalculator.test.ts`.

## Validation rules

| Field         | Rules                                                                                     |
| ------------- | ----------------------------------------------------------------------------------------- |
| Loan amount   | Required, digits only (commas allowed), up to 2 decimals, ₹1,000 to ₹100 crore, not negative or zero |
| Interest rate | Required, 0% to 50%, up to 4 decimals, not negative, well-formed decimal (rejects `8..5`, `8.`) |
| Tenure        | Required, positive whole number, at least 1 month or year, up to 40 years (480 months)    |

Errors appear under the field as soon as the value is invalid, and they clear as soon as you fix it. If you switch from months to years and the months don't divide evenly by 12 (for example, 18 months), the value is rounded to the nearest whole year and a note explains the rounding.

## Project structure

```
├── index.html                  # HTML entry, metadata, fonts
├── public/favicon.svg
├── src/
│   ├── main.tsx                # React root
│   ├── App.tsx                 # Page layout and Calculate behavior
│   ├── index.css               # Tailwind import and design tokens
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── LoanForm.tsx        # Form, actions, and field wiring
│   │   ├── NumberField.tsx     # Reusable labelled input with errors and hints
│   │   ├── TenureUnitToggle.tsx
│   │   ├── ResultsSection.tsx  # Results and empty state
│   │   ├── ResultCard.tsx
│   │   └── LoanBreakdown.tsx   # Principal vs. interest chart
│   ├── hooks/
│   │   └── useLoanCalculator.ts  # Form state, validation, derived results
│   └── utils/
│       ├── emiCalculator.ts      # Pure EMI math and tenure conversion
│       ├── validation.ts         # Field and form validation
│       ├── formatters.ts         # INR and percent formatting
│       ├── emiCalculator.test.ts
│       └── validation.test.ts
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Installation

Requirements: Node.js 20 or later.

```bash
npm install
```

## Running locally

```bash
npm run dev      # start the dev server at http://localhost:3000
npm run build    # type-check and build a production bundle into dist/
npm run preview  # serve the production build locally
npm test         # run the unit tests
```

 
