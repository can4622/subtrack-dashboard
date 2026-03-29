import { ReactNode } from "react"
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react"

interface AuthLayoutProps {
  children: ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full">
      {/* Left Pane - Value Proposition */}
      <div className="hidden lg:flex w-1/2 bg-slate-950 p-12 flex-col justify-between text-white relative overflow-hidden">
        {/* Abstract Background Effects */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px]" />
        
        <div className="relative z-10">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Zap className="h-8 w-8 text-emerald-400" />
            SubTrack
          </h1>
        </div>
        
        <div className="relative z-10 space-y-8 max-w-md">
          <div className="space-y-4">
            <h2 className="text-4xl font-semibold tracking-tight">
              Take control of your cash flow.
            </h2>
            <p className="text-slate-400 text-lg">
              The ultimate financial dashboard to monitor your recurring subscriptions, track daily expenses, and optimize your wealth.
            </p>
          </div>
          
          <div className="space-y-4 pt-8">
            <div className="flex items-center gap-3 text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span>Smart expense categorization</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span>Upcoming payment reminders</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              <span>Bank-grade security standards</span>
            </div>
          </div>
        </div>
        
        <div className="relative z-10 text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} SubTrack Inc. All rights reserved.
        </div>
      </div>
      
      {/* Right Pane - Form content */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800">
        <div className="w-full max-w-md space-y-8">
          {children}
        </div>
      </div>
    </div>
  )
}
