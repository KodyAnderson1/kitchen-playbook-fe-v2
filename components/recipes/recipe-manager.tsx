"use client"

import { useState } from "react"
import { Clock, Plus, ChefHat, BookOpen, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RecipeLibrary } from "./recipe-library"
import { RecipeDetails } from "./recipe-details"
import { AddRecipeModal } from "./add-recipe-modal"
import { RecipeStats } from "./recipe-stats"
import Link from "next/link"

export interface Recipe {
  id: string
  name: string
  type: "breakfast" | "lunch" | "dinner" | "snack" | "dessert"
  prepTime: number
  cookTime: number
  servings: number
  difficulty: "easy" | "medium" | "hard"
  ingredients: {
    name: string
    amount: string
    unit: string
    category: string
  }[]
  instructions: string[]
  nutrition: {
    calories: number
    protein: number
    carbs: number
    fat: number
    fiber: number
  }
  tags: string[]
  image?: string
  notes?: string
  rating?: number
  timesCooked: number
  lastCooked?: string
  isFavorite: boolean
  source?: string
  createdAt: string
}

const sampleRecipes: Recipe[] = [
  {
    id: "1",
    name: "Mediterranean Quinoa Bowl",
    type: "lunch",
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    difficulty: "easy",
    ingredients: [
      { name: "Quinoa", amount: "1", unit: "cup", category: "grains" },
      { name: "Cucumber", amount: "1", unit: "medium", category: "vegetables" },
      { name: "Cherry tomatoes", amount: "1", unit: "cup", category: "vegetables" },
      { name: "Feta cheese", amount: "100", unit: "g", category: "dairy" },
      { name: "Kalamata olives", amount: "1/4", unit: "cup", category: "pantry" },
      { name: "Olive oil", amount: "2", unit: "tbsp", category: "oils" },
      { name: "Lemon", amount: "1", unit: "medium", category: "fruits" },
    ],
    instructions: [
      "Cook quinoa according to package instructions",
      "Dice cucumber and halve cherry tomatoes",
      "Crumble feta cheese",
      "Mix all ingredients in a bowl",
      "Drizzle with olive oil and lemon juice",
      "Season with salt and pepper to taste",
    ],
    nutrition: {
      calories: 380,
      protein: 15,
      carbs: 45,
      fat: 18,
      fiber: 8,
    },
    tags: ["healthy", "vegetarian", "mediterranean", "gluten-free"],
    rating: 4.5,
    timesCooked: 12,
    lastCooked: "2024-01-10",
    isFavorite: true,
    createdAt: "2024-01-01",
  },
  {
    id: "2",
    name: "Herb-Crusted Salmon",
    type: "dinner",
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    difficulty: "medium",
    ingredients: [
      { name: "Salmon fillets", amount: "4", unit: "pieces", category: "seafood" },
      { name: "Fresh dill", amount: "2", unit: "tbsp", category: "herbs" },
      { name: "Fresh parsley", amount: "2", unit: "tbsp", category: "herbs" },
      { name: "Breadcrumbs", amount: "1/2", unit: "cup", category: "pantry" },
      { name: "Lemon", amount: "1", unit: "medium", category: "fruits" },
      { name: "Garlic", amount: "2", unit: "cloves", category: "vegetables" },
      { name: "Olive oil", amount: "2", unit: "tbsp", category: "oils" },
    ],
    instructions: [
      "Preheat oven to 400°F (200°C)",
      "Mix herbs, breadcrumbs, minced garlic, and olive oil",
      "Place salmon on baking sheet",
      "Press herb mixture onto salmon fillets",
      "Bake for 15-20 minutes until fish flakes easily",
      "Serve with lemon wedges",
    ],
    nutrition: {
      calories: 420,
      protein: 35,
      carbs: 8,
      fat: 28,
      fiber: 1,
    },
    tags: ["seafood", "healthy", "omega-3", "protein-rich"],
    rating: 4.8,
    timesCooked: 8,
    lastCooked: "2024-01-08",
    isFavorite: true,
    createdAt: "2024-01-01",
  },
]

export function RecipeManager() {
  const [recipes, setRecipes] = useState<Recipe[]>(sampleRecipes)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [activeTab, setActiveTab] = useState("library")

  const handleAddRecipe = (newRecipe: Omit<Recipe, "id" | "createdAt" | "timesCooked" | "lastCooked">) => {
    const recipe: Recipe = {
      ...newRecipe,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      timesCooked: 0,
    }
    setRecipes([...recipes, recipe])
    setShowAddModal(false)
  }

  const handleUpdateRecipe = (updatedRecipe: Recipe) => {
    setRecipes(recipes.map((r) => (r.id === updatedRecipe.id ? updatedRecipe : r)))
    setSelectedRecipe(updatedRecipe)
  }

  const handleDeleteRecipe = (recipeId: string) => {
    setRecipes(recipes.filter((r) => r.id !== recipeId))
    setSelectedRecipe(null)
  }

  const handleCookRecipe = (recipeId: string) => {
    setRecipes(
      recipes.map((r) =>
        r.id === recipeId
          ? { ...r, timesCooked: r.timesCooked + 1, lastCooked: new Date().toISOString().split("T")[0] }
          : r,
      ),
    )
  }

  const favoriteRecipes = recipes.filter((r) => r.isFavorite)
  const recentRecipes = recipes
    .filter((r) => r.lastCooked)
    .sort((a, b) => new Date(b.lastCooked!).getTime() - new Date(a.lastCooked!).getTime())
    .slice(0, 5)

  const getRecipeImage = (recipe: Recipe) => {
    // Mock images for different recipe types
    const imageMap: Record<string, string> = {
      "Mediterranean Quinoa Bowl": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&crop=center",
      "Herb-Crusted Salmon": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&crop=center",
    }
    return imageMap[recipe.name] || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center"
  }

  return (
    <div className="space-y-8">
      {/* Recent Recipes Section */}
      {recentRecipes.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">Recent</h2>
              <p className="text-sm text-muted-foreground">Your recently cooked recipes</p>
            </div>
          </div>

          <div className="space-y-4">
            {recentRecipes.slice(0, 3).map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => setSelectedRecipe(recipe)}
                className="group cursor-pointer"
              >
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-all duration-200 hover:scale-[1.02]">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
                    <img
                      src={getRecipeImage(recipe)}
                      alt={recipe.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                      {recipe.name}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {recipe.prepTime + recipe.cookTime}m
                      </div>
                      <span>Cooked {recipe.timesCooked} times</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-secondary/50 capitalize">
                        {recipe.type}
                      </span>
                      {recipe.isFavorite && (
                        <Heart className="h-3 w-3 fill-red-500 text-red-500" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* All Recipes Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold">My Recipes</h2>
            <p className="text-sm text-muted-foreground">{recipes.length} recipes in your collection</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          {recipes.slice(0, 4).map((recipe) => (
            <div
              key={recipe.id}
              onClick={() => setSelectedRecipe(recipe)}
              className="group cursor-pointer"
            >
              <div className="flex gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-all duration-200 hover:scale-[1.02]">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
                  <img
                    src={getRecipeImage(recipe)}
                    alt={recipe.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                        {recipe.name}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {recipe.prepTime + recipe.cookTime}m
                        </div>
                        <span className="capitalize">{recipe.difficulty}</span>
                        <span>⭐ {recipe.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {recipe.isFavorite && (
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-secondary/50 capitalize">
                      {recipe.type}
                    </span>
                    {recipe.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 rounded-full bg-muted capitalize">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {recipes.length > 4 && (
          <div className="pt-4 text-center">
            <Link
              href="/recipes/categories"
              className="text-sm text-primary hover:underline"
            >
              View all {recipes.length} recipes →
            </Link>
          </div>
        )}
      </section>

      {/* Recipe Details Modal */}
      {selectedRecipe && (
        <RecipeDetails
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          onUpdate={handleUpdateRecipe}
          onDelete={handleDeleteRecipe}
          onCook={handleCookRecipe}
        />
      )}

      {/* Add Recipe Modal */}
      {showAddModal && <AddRecipeModal onClose={() => setShowAddModal(false)} onAdd={handleAddRecipe} />}
    </div>
  )
}
