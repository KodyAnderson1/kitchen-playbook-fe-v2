"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { MealPlanner } from "@/components/meal-planning/meal-planner"

export default function MealPlanningClientPage() {
  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Meal Planning" />
      <main className="p-4 max-w-md mx-auto">
        <MealPlanner />
      </main>
      <BottomNavigation activeTab="scan" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
