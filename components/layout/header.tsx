'use client'

import { Button } from "@/components/ui/button"
import { logout } from "@/app/login/actions"
import { useCurrency } from "@/components/providers/currency-provider"

export function Header() {
  const { currency, setCurrency } = useCurrency()

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-white dark:bg-slate-950 px-4 lg:h-[60px] lg:px-6 justify-between shadow-sm">
      <div className="w-full flex-1 flex items-center gap-4">
        {/* Currency Toggle */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setCurrency('USD')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              currency === 'USD' 
                ? 'bg-white shadow-sm text-slate-900 dark:bg-slate-700 dark:text-white' 
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            USD
          </button>
          <button
            onClick={() => setCurrency('TRY')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              currency === 'TRY' 
                ? 'bg-white shadow-sm text-slate-900 dark:bg-slate-700 dark:text-white' 
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            TRY
          </button>
        </div>
      </div>
      <form action={logout}>
         <Button variant="outline" size="sm" className="font-medium">
            Logout
         </Button>
      </form>
    </header>
  )
}
