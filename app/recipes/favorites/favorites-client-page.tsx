"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star, Heart, Filter } from "lucide-react"
import Link from "next/link"

const favoriteRecipes = [
  {
    id: "1",
    name: "Fluffy Pancakes",
    category: "breakfast",
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "easy",
    rating: 4.8,
    timesCooked: 12,
    lastCooked: "2024-09-10",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop&crop=center",
    description: "Light, fluffy pancakes perfect for weekend mornings",
  },
  {
    id: "3",
    name: "Garlic Butter Salmon",
    category: "dinner",
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    difficulty: "medium",
    rating: 4.9,
    timesCooked: 8,
    lastCooked: "2024-09-08",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&crop=center",
    description: "Tender salmon with aromatic garlic butter sauce",
  },
  {
    id: "5",
    name: "Chicken Tikka Masala",
    category: "dinner",
    prepTime: 20,
    cookTime: 30,
    servings: 6,
    difficulty: "medium",
    rating: 4.7,
    timesCooked: 15,
    lastCooked: "2024-09-12",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&crop=center",
    description: "Rich and creamy Indian curry with tender chicken",
  },
]

export default function FavoriteRecipesClient() {
  const [recipes] = useState(favoriteRecipes)
  const [sortBy, setSortBy] = useState<"recent" | "frequent" | "rating">("recent")

  const handleQuickAdd = () => {
    console.log("Quick add recipe clicked")
  }

  const handleToggleFavorite = (recipeId: string) => {
    console.log("Remove from favorites:", recipeId)
  }

  const sortedRecipes = [...recipes].sort((a, b) => {
    switch (sortBy) {
      case "frequent":
        return b.timesCooked - a.timesCooked
      case "rating":
        return b.rating - a.rating
      case "recent":
      default:
        return new Date(b.lastCooked).getTime() - new Date(a.lastCooked).getTime()
    }
  })

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Favorite Recipes" showBack />

      <main className="p-4 max-w-md mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Your Favorites</h2>
            <p className="text-sm text-muted-foreground">
              {recipes.length} saved recipes
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortBy(sortBy === "recent" ? "frequent" : sortBy === "frequent" ? "rating" : "recent")}
            >
              <Filter className="h-4 w-4 mr-2" />
              {sortBy === "recent" ? "Recent" : sortBy === "frequent" ? "Frequent" : "Rating"}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {sortedRecipes.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No favorite recipes yet.</p>
              <p className="text-sm text-muted-foreground mt-2">
                Start adding recipes to your favorites!
              </p>
            </div>
          ) : (
            sortedRecipes.map((recipe, index) => (
              <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
                <div className="group cursor-pointer">
                  <div className="flex gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-all duration-200 hover:scale-[1.02]">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-base truncate group-hover:text-primary transition-colors">
                            {recipe.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                            {recipe.description}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs px-2 py-1 rounded-full bg-secondary/50 capitalize">
                              {recipe.category}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              Cooked {recipe.timesCooked} times
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            handleToggleFavorite(recipe.id)
                          }}
                          className="p-2 -m-2 hover:bg-muted rounded-lg transition-colors"
                        >
                          <Heart className="h-4 w-4 fill-red-500 text-red-500 hover:scale-110 transition-transform" />
                        </button>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-3">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {recipe.prepTime + recipe.cookTime}m
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {recipe.servings}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-current text-yellow-500" />
                          {recipe.rating}
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-muted capitalize">
                            {recipe.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </main>

      <BottomNavigation activeTab="recipes" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}