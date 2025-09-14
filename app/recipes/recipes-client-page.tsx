"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { RecipeManager } from "@/components/recipes/recipe-manager"
import { Heart, Grid3X3, Search, TrendingUp, Plus } from "lucide-react"
import Link from "next/link"

export default function RecipesClientPage() {
  const handleQuickAdd = () => {
    console.log("Quick add recipe clicked")
  }

  const quickActions = [
    {
      title: "Categories",
      description: "Browse by type",
      icon: Grid3X3,
      href: "/recipes/categories",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      title: "Favorites",
      description: "Your saved recipes",
      icon: Heart,
      href: "/recipes/favorites",
      gradient: "from-red-500 to-pink-500",
    },
    {
      title: "Search",
      description: "Find recipes",
      icon: Search,
      href: "/recipes/search",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Popular",
      description: "Trending now",
      icon: TrendingUp,
      href: "/recipes/popular",
      gradient: "from-purple-500 to-indigo-500",
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Recipes" />

      <main className="p-4 max-w-md mx-auto space-y-8">
        {/* Quick Actions */}
        <section>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <Link key={action.title} href={action.href}>
                  <div className="group cursor-pointer">
                    <div className="p-6 rounded-2xl hover:bg-muted/50 transition-all duration-300 hover:scale-[1.02]">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-base group-hover:text-primary transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Recipe Manager Component */}
        <section>
          <RecipeManager />
        </section>
      </main>

      <BottomNavigation activeTab="recipes" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
