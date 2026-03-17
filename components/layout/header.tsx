'use client'

import { Button } from "@/components/ui/button"
import { logout } from "@/app/login/actions"

export function Header() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 justify-between">
      <div className="w-full flex-1">
        {/* Mobile menu trigger could go here */}
      </div>
      <form action={logout}>
         <Button variant="outline" size="sm">
            Logout
         </Button>
      </form>
    </header>
  )
}
