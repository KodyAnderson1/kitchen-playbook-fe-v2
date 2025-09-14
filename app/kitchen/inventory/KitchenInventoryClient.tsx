"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { KitchenInventory } from "@/components/kitchen/kitchen-inventory"

export function KitchenInventoryClient() {
  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Kitchen Inventory" showBack />
      <main className="p-4 max-w-md mx-auto">
        <KitchenInventory />
      </main>
      <BottomNavigation activeTab="kitchen" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}