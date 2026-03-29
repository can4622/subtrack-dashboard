'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addSubscription(formData: FormData) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Not authenticated')
  }

  const name = formData.get('name') as string
  const amount = Number(formData.get('amount'))
  const billing_cycle = formData.get('billing_cycle') as string
  const next_payment_date = formData.get('next_payment_date') as string
  const category = formData.get('category') as string

  const { error } = await supabase
    .from('subscriptions')
    .insert({
      user_id: user.id,
      name,
      amount,
      billing_cycle,
      next_payment_date,
      category,
    })

  if (error) {
    console.error('Error adding subscription', error)
    throw new Error('Failed to add subscription')
  }

  revalidatePath('/dashboard/subscriptions')
}

export async function updateSubscription(id: string, formData: FormData) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Not authenticated')
  }

  const name = formData.get('name') as string
  const amount = Number(formData.get('amount'))
  const billing_cycle = formData.get('billing_cycle') as string
  const next_payment_date = formData.get('next_payment_date') as string
  const category = formData.get('category') as string

  const { error } = await supabase
    .from('subscriptions')
    .update({
      name,
      amount,
      billing_cycle,
      next_payment_date,
      category,
    })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Error updating subscription', error)
    throw new Error('Failed to update subscription')
  }

  revalidatePath('/dashboard/subscriptions')
}

export async function deleteSubscription(id: string) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Not authenticated')
  }

  const { error } = await supabase
    .from('subscriptions')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Error deleting subscription', error)
    throw new Error('Failed to delete subscription')
  }

  revalidatePath('/dashboard/subscriptions')
}
