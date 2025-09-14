"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { RecipePageDetails } from "@/components/recipes/recipe-page-details"
import { notFound } from "next/navigation"

interface RecipePageProps {
  params: {
    id: string
  }
}

export default function RecipeClientPage({ params }: RecipePageProps) {
  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  // In a real app, you'd validate the ID and fetch recipe data
  if (!params.id || params.id === "undefined") {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Recipe Details" showBack />
      <main className="p-4 max-w-md mx-auto">
        <RecipePageDetails recipeId={params.id} />
      </main>
      <BottomNavigation activeTab="recipes" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
