import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

interface Errors {
  amount?: string
  rate?: string
  tenure?: string
}

interface Results {
  emi: number
  totalInterest: number
  totalPayment: number
}

const formatINR = (value: number) =>
  value.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

function App() {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [tenure, setTenure] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [results, setResults] = useState<Results | null>(null)

  const validate = (): Errors => {
    const next: Errors = {}

    const amountNum = Number(amount)
    if (!amount.trim()) next.amount = 'Loan amount is required.'
    else if (!Number.isFinite(amountNum) || amountNum <= 0)
      next.amount = 'Loan amount must be greater than zero.'

    const rateNum = Number(rate)
    if (!rate.trim()) next.rate = 'Interest rate is required.'
    else if (!Number.isFinite(rateNum) || rateNum <= 0)
      next.rate = 'Interest rate must be greater than zero.'

    const tenureNum = Number(tenure)
    if (!tenure.trim()) next.tenure = 'Loan tenure is required.'
    else if (!Number.isInteger(tenureNum) || tenureNum <= 0)
      next.tenure = 'Tenure must be a whole number of months (at least 1).'

    return next
  }

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault()

    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setResults(null)
      return
    }

    const principal = Number(amount)
    const monthlyRate = Number(rate) / 12 / 100
    const months = Number(tenure)

    // Standard EMI formula: P * r * (1+r)^n / ((1+r)^n - 1)
    const factor = Math.pow(1 + monthlyRate, months)
    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * factor) / (factor - 1)

    setResults({
      emi,
      totalInterest: emi * months - principal,
      totalPayment: emi * months,
    })
  }

  const handleReset = () => {
    setAmount('')
    setRate('')
    setTenure('')
    setErrors({})
    setResults(null)
  }

  return (
    <main className="page">
      <div className="card">
        <header className="card-header">
          <h1>Loan EMI Calculator</h1>
          <p>Estimate your monthly payment in seconds.</p>
        </header>

        <form onSubmit={handleCalculate} noValidate>
          <div className="field">
            <label htmlFor="amount">Loan Amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="0"
              placeholder="e.g. 500000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'amount-error' : undefined}
            />
            {errors.amount && (
              <p id="amount-error" className="error" role="alert">
                {errors.amount}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual Interest Rate (%)</label>
            <input
              id="rate"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 8.5"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              aria-invalid={Boolean(errors.rate)}
              aria-describedby={errors.rate ? 'rate-error' : undefined}
            />
            {errors.rate && (
              <p id="rate-error" className="error" role="alert">
                {errors.rate}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan Tenure (months)</label>
            <input
              id="tenure"
              type="number"
              min="0"
              placeholder="e.g. 60"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              aria-invalid={Boolean(errors.tenure)}
              aria-describedby={errors.tenure ? 'tenure-error' : undefined}
            />
            {errors.tenure && (
              <p id="tenure-error" className="error" role="alert">
                {errors.tenure}
              </p>
            )}
          </div>

          <div className="actions">
            <button type="submit" className="btn btn-primary">
              Calculate
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        {results && (
          <section className="results" aria-live="polite">
            <h2>Your Results</h2>
            <div className="result-card highlight">
              <span className="result-label">Monthly EMI</span>
              <span className="result-value">{formatINR(results.emi)}</span>
            </div>
            <div className="result-row">
              <div className="result-card">
                <span className="result-label">Total Interest</span>
                <span className="result-value small">
                  {formatINR(results.totalInterest)}
                </span>
              </div>
              <div className="result-card">
                <span className="result-label">Total Payment</span>
                <span className="result-value small">
                  {formatINR(results.totalPayment)}
                </span>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export default App
