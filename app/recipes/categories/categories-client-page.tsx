"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Coffee, Sun, Moon, Cookie, Salad, Pizza, Soup } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    id: "breakfast",
    name: "Breakfast",
    description: "Start your day right",
    icon: Coffee,
    count: 12,
    color: "bg-orange-500",
  },
  {
    id: "lunch",
    name: "Lunch",
    description: "Midday meals",
    icon: Sun,
    count: 18,
    color: "bg-yellow-500",
  },
  {
    id: "dinner",
    name: "Dinner",
    description: "Evening favorites",
    icon: Moon,
    count: 24,
    color: "bg-blue-500",
  },
  {
    id: "snack",
    name: "Snacks",
    description: "Quick bites",
    icon: Cookie,
    count: 8,
    color: "bg-green-500",
  },
  {
    id: "dessert",
    name: "Desserts",
    description: "Sweet treats",
    icon: Cookie,
    count: 15,
    color: "bg-pink-500",
  },
  {
    id: "vegetarian",
    name: "Vegetarian",
    description: "Plant-based meals",
    icon: Salad,
    count: 22,
    color: "bg-green-600",
  },
  {
    id: "quick",
    name: "Quick Meals",
    description: "Ready in 30 min",
    icon: Pizza,
    count: 16,
    color: "bg-red-500",
  },
  {
    id: "comfort",
    name: "Comfort Food",
    description: "Soul-warming dishes",
    icon: Soup,
    count: 14,
    color: "bg-amber-600",
  },
]

export default function RecipeCategoriesClient() {
  const handleQuickAdd = () => {
    console.log("Quick add recipe clicked")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Recipe Categories" showBack />

      <main className="p-4 max-w-md mx-auto space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-lg font-semibold text-muted-foreground">
            Browse by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.id} href={`/recipes/categories/${category.id}`}>
                <div className="group cursor-pointer">
                  <div className="p-6 rounded-2xl hover:bg-muted/50 transition-all duration-300 hover:scale-[1.02] text-center space-y-4">
                    <div className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-base group-hover:text-primary transition-colors">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs px-3 py-1">
                      {category.count} recipes
                    </Badge>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Popular Tags */}
        <div className="bg-muted/20 rounded-2xl p-6">
          <h3 className="text-base font-semibold mb-4">Popular Tags</h3>
          <div className="flex flex-wrap gap-3">
            {["Easy", "Healthy", "Gluten-Free", "Low-Carb", "Italian", "Asian", "Mexican", "Mediterranean"].map((tag) => (
              <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-muted/50 transition-colors px-3 py-1.5 rounded-full">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </main>

      <BottomNavigation activeTab="recipes" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}