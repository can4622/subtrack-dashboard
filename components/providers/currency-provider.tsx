'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Currency = 'USD' | 'TRY'

interface CurrencyContextType {
  currency: Currency
  setCurrency: (c: Currency) => void
  formatAmount: (amount: number) => string
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('USD')

  // Load from local storage on mount if available
  useEffect(() => {
    const saved = localStorage.getItem('subtrack-currency') as Currency
    if (saved && (saved === 'USD' || saved === 'TRY')) {
      setCurrency(saved)
    }
  }, [])

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('subtrack-currency', currency)
  }, [currency])

  const formatAmount = (amount: number) => {
    if (currency === 'TRY') {
      // Very basic conversion rate for demonstration, 
      // ideally fetched from an API, but user didn't specify dynamic rates.
      // Let's assume 1 USD = 32 TRY for this mockup.
      const tryAmount = amount * 32
      return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY',
      }).format(tryAmount)
    }
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatAmount }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return context
}
