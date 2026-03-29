'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { CategoryPieChart } from '@/components/dashboard/category-pie-chart'
import { SpendingBarChart } from '@/components/dashboard/spending-bar-chart'
import { Subscription, Expense } from '@/types/database'
import { createClient } from '@/utils/supabase/client'
import { useCurrency } from '@/components/providers/currency-provider'
import { ArrowUpRight, CreditCard, Activity, Wallet } from 'lucide-react'

export default function DashboardPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { formatAmount } = useCurrency()
  const supabase = createClient()

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const [{ data: subs }, { data: exps }] = await Promise.all([
        supabase.from('subscriptions').select('*').eq('user_id', user.id),
        supabase.from('expenses').select('*').eq('user_id', user.id)
      ])

      setSubscriptions((subs as Subscription[]) || [])
      setExpenses((exps as Expense[]) || [])
      setIsLoading(false)
    }

    loadData()
  }, [supabase])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-8 w-32 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
          <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
        </div>
      </div>
    )
  }

  // Metrics Logic
  const today = new Date()
  const next7Days = new Date(today)
  next7Days.setDate(today.getDate() + 7)

  const activeSubsCount = subscriptions.length
  
  const upcomingPayments = subscriptions.filter(sub => {
    const paymentDate = new Date(sub.next_payment_date)
    return paymentDate >= today && paymentDate <= next7Days
  }).length

  const currentMonth = today.getMonth()
  const currentYear = today.getFullYear()
  
  const monthlyExpensesSum = expenses.filter(exp => {
    const expDate = new Date(exp.date)
    return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear
  }).reduce((acc, curr) => acc + curr.amount, 0)

  // Assuming monthly subs hit this month for simplicity
  const monthlySubsSum = Math.round(subscriptions.reduce((acc, curr) => {
    if (curr.billing_cycle === 'monthly') return acc + curr.amount
    if (curr.billing_cycle === 'yearly') return acc + (curr.amount / 12)
    return acc
  }, 0) * 100) / 100

  const totalSpentThisMonth = monthlyExpensesSum + monthlySubsSum

  // Category Pie Chart Data
  const categoryMap = new Map<string, number>()
  subscriptions.forEach(s => categoryMap.set(s.category, (categoryMap.get(s.category) || 0) + s.amount))
  expenses.forEach(e => categoryMap.set(e.category, (categoryMap.get(e.category) || 0) + e.amount))
  
  const pieData = Array.from(categoryMap.entries()).map(([name, value]) => ({ name, value }))

  // Spending Bar Chart Data
  const barDataMap = new Map<string, number>()
  const thirtyDaysAgo = new Date(today)
  thirtyDaysAgo.setDate(today.getDate() - 30)

  expenses.forEach(e => {
    const d = new Date(e.date)
    if (d >= thirtyDaysAgo) {
      const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
      barDataMap.set(dateStr, (barDataMap.get(dateStr) || 0) + e.amount)
    }
  })

  // Sort dates
  const sortedBarData = Array.from(barDataMap.entries())
    .map(([name, Total]) => ({ name, Total }))
    .sort((a, b) => new Date(a.name).getTime() - new Date(b.name).getTime())

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome back. Here&apos;s a snapshot of your finances.</p>
      </div>

      {/* Bento Grid layout for metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        
        {/* Main large metric */}
        <Card className="lg:col-span-2 bg-indigo-600 text-white shadow-md border-0 rounded-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-20 -mt-20"></div>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-indigo-100 font-medium text-sm">Total Spent This Month</CardTitle>
            <Wallet className="h-4 w-4 text-indigo-200" />
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-4xl md:text-5xl font-bold tracking-tight mt-2">{formatAmount(totalSpentThisMonth)}</div>
            <div className="flex items-center gap-1 mt-4 text-indigo-100 text-sm bg-indigo-500/30 w-fit px-2 py-1 rounded-md">
              <span className="font-semibold">{formatAmount(monthlyExpensesSum)}</span> expenses + <span className="font-semibold">{formatAmount(monthlySubsSum)}</span> subs
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200 dark:border-slate-800 rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Upcoming Payments</CardTitle>
            <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
              <Activity className="h-4 w-4 text-amber-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{upcomingPayments}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">Due in the next 7 days</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200 dark:border-slate-800 rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Subscriptions</CardTitle>
            <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
              <CreditCard className="h-4 w-4 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{activeSubsCount}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">Total recurring services</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm border-slate-200 dark:border-slate-800 rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Recent Spending Trend <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </CardTitle>
            <CardDescription>Daily expenses from the last 30 days</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            {sortedBarData.length > 0 ? (
               <SpendingBarChart data={sortedBarData} />
            ) : (
                <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500">
                    No recent expenses to display.
                </div>
            )}
          </CardContent>
        </Card>
        
        <Card className="col-span-3 shadow-sm border-slate-200 dark:border-slate-800 rounded-2xl">
          <CardHeader>
            <CardTitle>Spend by Category</CardTitle>
            <CardDescription>Distribution of all expenses and subs</CardDescription>
          </CardHeader>
          <CardContent>
             {pieData.length > 0 ? (
                <CategoryPieChart data={pieData} />
             ) : (
                <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500">
                    No categorizable data found.
                </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
