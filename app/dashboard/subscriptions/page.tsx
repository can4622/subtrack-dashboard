'use client'

import { useState, useEffect } from 'react'
import { Subscription } from '@/types/database'
import { NewSubscriptionDialog } from '@/components/subscriptions/new-subscription-dialog'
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

export default function SubscriptionsPage() {
  const [subs, setSubs] = useState<Subscription[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { formatAmount } = useCurrency()
  const supabase = createClient()

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: subscriptions } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      setSubs((subscriptions as Subscription[]) || [])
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

  // Calculate monthly cost
  const totalMonthly = subs.reduce((acc, sub) => {
    if (sub.billing_cycle === 'monthly') return acc + sub.amount
    if (sub.billing_cycle === 'yearly') return acc + (sub.amount / 12)
    return acc
  }, 0)

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Subscriptions</h1>
        <NewSubscriptionDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-slate-200 dark:border-slate-800 rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Total Monthly Cost
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{formatAmount(totalMonthly)}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
              Across {subs.length} active subscription(s)
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-slate-200 dark:border-slate-800 rounded-2xl">
        <CardHeader>
          <CardTitle>Active Subscriptions</CardTitle>
          <CardDescription>
            Manage your recurring subscription payments here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {subs.length === 0 ? (
            <div className="flex items-center justify-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500">
              No subscriptions found. Add one to get started!
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Cycle</TableHead>
                  <TableHead>Next Payment</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subs.map((sub) => (
                  <TableRow key={sub.id}>
                    <TableCell className="font-medium">{sub.name}</TableCell>
                    <TableCell>{sub.category}</TableCell>
                    <TableCell className="capitalize">{sub.billing_cycle}</TableCell>
                    <TableCell>{new Date(sub.next_payment_date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right font-medium">{formatAmount(sub.amount)}</TableCell>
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
