const rates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  KES: 127.5,
}

export function convertCurrency(priceUSD: number, currency: string): number {
  return Math.round(priceUSD * (rates[currency] || 1))
}

export function formatCurrency(amount: number, currency: string): string {
  const converted = convertCurrency(amount, currency)
  const symbols: Record<string, string> = { USD: '$', EUR: '€', KES: 'KSh ' }
  const sym = symbols[currency] || '$'

  if (currency === 'KES') {
    return `${sym}${converted.toLocaleString()}`
  }
  if (converted >= 1000000) {
    return `${sym}${(converted / 1000000).toFixed(1)}M`
  }
  return `${sym}${converted.toLocaleString()}`
}
