"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { KitchenDashboard } from "@/components/kitchen/kitchen-dashboard"

export default function KitchenPageClient() {
  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Kitchen" />
      <main className="p-4 max-w-md mx-auto">
        <KitchenDashboard />
      </main>
      <BottomNavigation activeTab="kitchen" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
