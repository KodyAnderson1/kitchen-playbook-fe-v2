"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { HealthDiary } from "@/components/health/health-diary"

export default function HealthPageClient() {
  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Health Diary" />
      <main className="p-4 max-w-md mx-auto">
        <HealthDiary />
      </main>
      <BottomNavigation activeTab="health" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
