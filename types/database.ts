export type BillingCycle = 'monthly' | 'yearly';

export interface Subscription {
  id: string; // UUID from Supabase
  user_id: string; // The owner
  name: string;
  amount: number;
  billing_cycle: BillingCycle;
  next_payment_date: string; // ISO date string
  category: string;
  created_at?: string;
}

export interface Expense {
  id: string; // UUID
  user_id: string;
  title: string;
  amount: number;
  date: string; // Date of expense
  category: string;
  created_at?: string;
}
