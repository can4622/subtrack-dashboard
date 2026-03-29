'use client'

import { useState } from "react"
import Link from "next/link"
import { ShieldAlert } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthLayout } from "@/components/auth/auth-layout"
import { signup } from "../login/actions"

export default function RegisterPage({ searchParams }: { searchParams?: { message?: string } }) {
  const [passwordError, setPasswordError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validatePassword = (password: string) => {
    if (password.length < 8) return "Password must be at least 8 characters long."
    if (!/[A-Z]/.test(password)) return "Password must contain at least 1 uppercase letter."
    if (!/[0-9]/.test(password)) return "Password must contain at least 1 number."
    return ""
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget)
    const password = formData.get("password") as string
    
    const error = validatePassword(password)
    if (error) {
      e.preventDefault()
      setPasswordError(error)
      return
    }
    
    setPasswordError("")
    setIsSubmitting(true)
  }

  return (
    <AuthLayout>
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Create an account</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Start taking control of your cash flow today
        </p>
      </div>
      
      {(searchParams?.message || passwordError) && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm flex items-center gap-2 border border-red-100">
          <ShieldAlert className="h-4 w-4" />
          {passwordError || searchParams?.message}
        </div>
      )}

      <form action={signup} onSubmit={handleSubmit} className="space-y-5">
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
          <Label htmlFor="password">Password</Label>
          <Input 
            id="password" 
            name="password" 
            type="password" 
            required 
            className="h-11 focus-visible:ring-indigo-600"
          />
          <p className="text-xs text-slate-500">
            Must be at least 8 characters with 1 uppercase letter and 1 number.
          </p>
        </div>
        
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
        >
          {isSubmitting ? "Creating account..." : "Sign Up"}
        </Button>
      </form>

      <div className="text-center text-sm">
        <span className="text-slate-500">Already have an account? </span>
        <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
          Log in
        </Link>
      </div>
    </AuthLayout>
  )
}
