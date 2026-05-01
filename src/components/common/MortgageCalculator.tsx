import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator } from 'lucide-react'

interface Props {
  price: number
  currency: string
}

export function MortgageCalculator({ price, currency }: Props) {
  const [downPayment, setDownPayment] = useState(price * 0.2)
  const [years, setYears] = useState(30)
  const [rate, setRate] = useState(6.5)

  const loan = price - downPayment
  const monthlyRate = rate / 100 / 12
  const payments = years * 12
  const monthly =
    loan > 0
      ? (loan * (monthlyRate * Math.pow(1 + monthlyRate, payments))) /
        (Math.pow(1 + monthlyRate, payments) - 1)
      : 0

  const symbols: Record<string, string> = { USD: '$', EUR: '€', KES: 'KSh' }
  const sym = symbols[currency] || '$'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
    >
      <div className="flex items-center gap-2 mb-5">
        <Calculator className="w-5 h-5 text-amber-500" />
        <h3 className="font-semibold text-gray-900 dark:text-white">Mortgage Calculator</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            Down Payment: {sym}{downPayment.toLocaleString()}
          </label>
          <input
            type="range"
            min={price * 0.05}
            max={price * 0.5}
            step={1000}
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="w-full accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>5%</span>
            <span>50%</span>
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            Interest Rate: {rate}%
          </label>
          <input
            type="range"
            min={2}
            max={12}
            step={0.25}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>2%</span>
            <span>12%</span>
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            Loan Term: {years} years
          </label>
          <div className="flex gap-2">
            {[15, 20, 25, 30].map((y) => (
              <button
                key={y}
                onClick={() => setYears(y)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors ${
                  years === y
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {y}y
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Estimated Monthly
            </span>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {sym}{Math.round(monthly).toLocaleString()}
            </span>
          </div>
          <p className="text-[10px] text-gray-400 mt-1">
            * This is an estimate. Actual rates may vary.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
