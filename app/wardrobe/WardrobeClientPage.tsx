"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { WardrobeInventory } from "@/components/wardrobe/wardrobe-inventory"

export default function WardrobeClientPage() {
  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Wardrobe Inventory" />
      <main className="p-4 max-w-md mx-auto">
        <WardrobeInventory />
      </main>
      <BottomNavigation activeTab="wardrobe" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
