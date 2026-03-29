import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { CurrencyProvider } from "@/components/providers/currency-provider"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CurrencyProvider>
      <div className="grid min-h-screen w-full lg:grid-cols-[250px_1fr]">
        <Sidebar />
        <div className="flex flex-col">
          <Header />
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-slate-50/50 dark:bg-slate-950/50">
            {children}
          </main>
        </div>
      </div>
    </CurrencyProvider>
  )
}
