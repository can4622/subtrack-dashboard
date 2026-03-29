'use client'

import { useState, useEffect } from 'react'
import { Expense } from '@/types/database'
import { NewExpenseDialog } from '@/components/expenses/new-expense-dialog'
import { createClient } from '@/utils/supabase/client'
import { useCurrency } from '@/components/providers/currency-provider'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ExpensesPage() {
  const [exps, setExps] = useState<Expense[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { formatAmount } = useCurrency()
  const supabase = createClient()

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: expenses } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })

      setExps((expenses as Expense[]) || [])
      setIsLoading(false)
    }

    loadData()
  }, [supabase])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-8 w-32 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
        </div>
      </div>
    )
  }

  const totalExpenses = exps.reduce((acc, exp) => acc + exp.amount, 0)

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Expenses</h1>
        <NewExpenseDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-slate-200 dark:border-slate-800 rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Total Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{formatAmount(totalExpenses)}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
              Total lifetime tracked expenses
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-slate-200 dark:border-slate-800 rounded-2xl">
        <CardHeader>
          <CardTitle>Recent Expenses</CardTitle>
          <CardDescription>
            A list of your tracked daily or one-off expenses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {exps.length === 0 ? (
            <div className="flex items-center justify-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500">
              No expenses found. Add one to get started!
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exps.map((exp) => (
                  <TableRow key={exp.id}>
                    <TableCell className="font-medium">{exp.title}</TableCell>
                    <TableCell>{exp.category}</TableCell>
                    <TableCell>{new Date(exp.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right font-medium">{formatAmount(exp.amount)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
