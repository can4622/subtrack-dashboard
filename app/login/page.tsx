import { Metadata } from "next"
import Link from "next/link"
import { ShieldAlert } from "lucide-react"

export const metadata: Metadata = {
  title: "Login - SubTrack",
  description: "Login to your account",
}

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { login } from "./actions"
import { AuthLayout } from "@/components/auth/auth-layout"

interface PageProps {
  searchParams: { message: string }
}

export default function LoginPage({ searchParams }: PageProps) {
  return (
    <AuthLayout>
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Enter your credentials to access your dashboard
        </p>
      </div>
      
      {searchParams?.message && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm flex items-center gap-2 border border-red-100">
          <ShieldAlert className="h-4 w-4" />
          {searchParams.message}
        </div>
      )}

      <form action={login} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input 
            id="email" 
            name="email" 
            type="email" 
            placeholder="m@example.com" 
            required 
            className="h-11 focus-visible:ring-indigo-600"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link 
              href="/forgot-password" 
              className="text-sm text-indigo-600 hover:text-indigo-500 font-medium"
            >
              Forgot password?
            </Link>
          </div>
          <Input 
            id="password" 
            name="password" 
            type="password" 
            required 
            className="h-11 focus-visible:ring-indigo-600"
          />
        </div>
        <Button 
          type="submit" 
          className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
        >
          Sign In
        </Button>
      </form>

      <div className="text-center text-sm">
        <span className="text-slate-500">Don&apos;t have an account? </span>
        <Link href="/register" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
          Sign up
        </Link>
      </div>
    </AuthLayout>
  )
}
