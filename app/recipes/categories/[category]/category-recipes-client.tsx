"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { RecipeLibrary } from "@/components/recipes/recipe-library"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star, Heart } from "lucide-react"
import Link from "next/link"

interface CategoryRecipesClientProps {
  category: string
}

// Mock recipe data filtered by category
const getCategoryRecipes = (category: string) => {
  const allRecipes = [
    {
      id: "1",
      name: "Fluffy Pancakes",
      category: "breakfast",
      prepTime: 10,
      cookTime: 15,
      servings: 4,
      difficulty: "easy",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop&crop=center",
      isFavorite: true,
      description: "Light, fluffy pancakes perfect for weekend mornings",
    },
    {
      id: "2",
      name: "Mediterranean Quinoa Bowl",
      category: "lunch",
      prepTime: 15,
      cookTime: 20,
      servings: 2,
      difficulty: "medium",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&crop=center",
      isFavorite: false,
      description: "Fresh, healthy bowl packed with Mediterranean flavors",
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
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&crop=center",
      isFavorite: true,
      description: "Tender salmon with aromatic garlic butter sauce",
    },
    {
      id: "4",
      name: "Chocolate Chip Cookies",
      category: "dessert",
      prepTime: 15,
      cookTime: 12,
      servings: 24,
      difficulty: "easy",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop&crop=center",
      isFavorite: false,
      description: "Classic chewy chocolate chip cookies everyone loves",
    },
  ]

  return allRecipes.filter(recipe => recipe.category === category)
}

export default function CategoryRecipesClient({ category }: CategoryRecipesClientProps) {
  const [recipes] = useState(getCategoryRecipes(category))
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1)

  const handleQuickAdd = () => {
    console.log("Quick add recipe clicked")
  }

  const handleToggleFavorite = (recipeId: string) => {
    console.log("Toggle favorite for recipe:", recipeId)
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title={`${categoryName} Recipes`} showBack />

      <main className="p-4 max-w-md mx-auto space-y-6">
        <div className="text-center mb-6">
          <Badge variant="secondary" className="mb-2">
            {recipes.length} recipes
          </Badge>
          <p className="text-sm text-muted-foreground">
            Delicious {categoryName.toLowerCase()} recipes for every occasion
          </p>
        </div>

        <div className="space-y-6">
          {recipes.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍽️</span>
              </div>
              <p className="text-muted-foreground">No recipes found in this category yet.</p>
              <p className="text-sm text-muted-foreground mt-2">
                Be the first to add one!
              </p>
            </div>
          ) : (
            recipes.map((recipe) => (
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
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            handleToggleFavorite(recipe.id)
                          }}
                          className="p-2 -m-2 hover:bg-muted rounded-lg transition-colors"
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              recipe.isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground hover:text-red-500"
                            } transition-colors`}
                          />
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