import { AppSidebar } from '@/components/app-sidebar'
import { Dashboard } from '@/components/dashboard'

export default function HomePage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <Dashboard />
      </main>
    </div>
  )
}
