'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addExpense(formData: FormData) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Not authenticated')
  }

  const title = formData.get('title') as string
  const amount = Number(formData.get('amount'))
  const date = formData.get('date') as string
  const category = formData.get('category') as string

  const { error } = await supabase
    .from('expenses')
    .insert({
      user_id: user.id,
      title,
      amount,
      date,
      category,
    })

  if (error) {
    console.error('Error adding expense', error)
    throw new Error('Failed to add expense')
  }

  revalidatePath('/dashboard/expenses')
}

export async function deleteExpense(id: string) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Not authenticated')
  }

  const { error } = await supabase
    .from('expenses')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Error deleting expense', error)
    throw new Error('Failed to delete expense')
  }

  revalidatePath('/dashboard/expenses')
}
