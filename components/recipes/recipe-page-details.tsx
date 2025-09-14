"use client"

import { useState } from "react"
import { Clock, Users, ChefHat, Star, Edit, Trash2, ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Recipe } from "./recipe-manager"
import { useRouter } from "next/navigation"

interface RecipePageDetailsProps {
  recipeId: string
}

// Mock function to get recipe by ID
const getRecipeById = (id: string): Recipe | null => {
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
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&crop=center",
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
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop&crop=center",
    },
    {
      id: "3",
      name: "Chocolate Chip Pancakes",
      type: "breakfast",
      prepTime: 10,
      cookTime: 15,
      servings: 4,
      difficulty: "easy",
      ingredients: [
        { name: "All-purpose flour", amount: "2", unit: "cups", category: "pantry" },
        { name: "Baking powder", amount: "2", unit: "tsp", category: "pantry" },
        { name: "Salt", amount: "1/2", unit: "tsp", category: "pantry" },
        { name: "Sugar", amount: "2", unit: "tbsp", category: "pantry" },
        { name: "Milk", amount: "1.5", unit: "cups", category: "dairy" },
        { name: "Egg", amount: "1", unit: "large", category: "dairy" },
        { name: "Butter", amount: "3", unit: "tbsp", category: "dairy" },
        { name: "Chocolate chips", amount: "1/2", unit: "cup", category: "pantry" },
      ],
      instructions: [
        "Mix dry ingredients in a large bowl",
        "Whisk wet ingredients in another bowl",
        "Combine wet and dry ingredients until just mixed",
        "Fold in chocolate chips",
        "Heat griddle or pan over medium heat",
        "Pour batter and cook until bubbles form, then flip",
        "Cook until golden brown on both sides",
      ],
      nutrition: {
        calories: 320,
        protein: 8,
        carbs: 45,
        fat: 12,
        fiber: 2,
      },
      tags: ["breakfast", "sweet", "easy", "family-friendly"],
      rating: 4.7,
      timesCooked: 15,
      lastCooked: "2024-01-12",
      isFavorite: true,
      createdAt: "2024-01-01",
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop&crop=center",
    },
  ]

  return sampleRecipes.find(recipe => recipe.id === id) || null
}

export function RecipePageDetails({ recipeId }: RecipePageDetailsProps) {
  const recipe = getRecipeById(recipeId)
  const [isFavorite, setIsFavorite] = useState(recipe?.isFavorite || false)
  const router = useRouter()

  if (!recipe) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🍽️</span>
        </div>
        <p className="text-muted-foreground">Recipe not found.</p>
      </div>
    )
  }

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite)
    console.log("Toggle favorite for recipe:", recipe.id)
  }

  const handleCook = () => {
    router.push(`/recipes/${recipe.id}/cook`)
  }

  const totalTime = recipe.prepTime + recipe.cookTime

  return (
    <div className="space-y-6">
      {/* Hero Image and Title */}
      {recipe.image && (
        <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-muted">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h1 className="text-2xl font-bold text-white mb-2">{recipe.name}</h1>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="capitalize bg-white/20 text-white border-white/30">
                {recipe.type}
              </Badge>
              <Badge variant="outline" className="capitalize bg-white/20 text-white border-white/30">
                {recipe.difficulty}
              </Badge>
              {recipe.rating && (
                <div className="flex items-center gap-1 bg-white/20 rounded-full px-2 py-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-white">{recipe.rating}</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={handleToggleFavorite}
            className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full transition-colors hover:bg-white/30"
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-white"}`} />
          </button>
        </div>
      )}

      {/* Recipe Info Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-muted/20 rounded-2xl p-4 text-center">
          <Clock className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
          <div className="text-lg font-semibold">{totalTime}m</div>
          <div className="text-xs text-muted-foreground">Total Time</div>
        </div>
        <div className="bg-muted/20 rounded-2xl p-4 text-center">
          <Users className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
          <div className="text-lg font-semibold">{recipe.servings}</div>
          <div className="text-xs text-muted-foreground">Servings</div>
        </div>
        <div className="bg-muted/20 rounded-2xl p-4 text-center">
          <ChefHat className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
          <div className="text-lg font-semibold">{recipe.timesCooked}</div>
          <div className="text-xs text-muted-foreground">Times Cooked</div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-3">
        {recipe.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="text-sm px-3 py-1.5 rounded-full">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Ingredients Section */}
      <div className="bg-muted/10 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Ingredients</h3>
          <Button variant="outline" size="sm" className="rounded-full">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to List
          </Button>
        </div>
        <div className="space-y-3">
          {recipe.ingredients.map((ingredient, index) => (
            <div key={index} className="group">
              <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl hover:bg-muted/30 transition-all duration-200">
                <span className="font-medium">{ingredient.name}</span>
                <span className="text-sm text-muted-foreground">
                  {ingredient.amount} {ingredient.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instructions Section */}
      <div className="bg-muted/10 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-semibold">Instructions</h3>
        <div className="space-y-4">
          {recipe.instructions.map((instruction, index) => (
            <div key={index} className="group">
              <div className="flex gap-4 p-3 rounded-xl hover:bg-muted/20 transition-all duration-200">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform">
                  {index + 1}
                </div>
                <p className="text-sm leading-relaxed pt-1.5">{instruction}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nutrition Section */}
      <div className="bg-muted/10 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-semibold">Nutrition Information</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-primary/10 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-primary">{recipe.nutrition.calories}</div>
            <div className="text-sm text-muted-foreground mt-1">Calories</div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-2 rounded-lg hover:bg-muted/20 transition-colors">
              <span className="text-sm font-medium">Protein</span>
              <span className="text-sm font-semibold bg-muted/30 px-3 py-1 rounded-full">{recipe.nutrition.protein}g</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded-lg hover:bg-muted/20 transition-colors">
              <span className="text-sm font-medium">Carbs</span>
              <span className="text-sm font-semibold bg-muted/30 px-3 py-1 rounded-full">{recipe.nutrition.carbs}g</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded-lg hover:bg-muted/20 transition-colors">
              <span className="text-sm font-medium">Fat</span>
              <span className="text-sm font-semibold bg-muted/30 px-3 py-1 rounded-full">{recipe.nutrition.fat}g</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded-lg hover:bg-muted/20 transition-colors">
              <span className="text-sm font-medium">Fiber</span>
              <span className="text-sm font-semibold bg-muted/30 px-3 py-1 rounded-full">{recipe.nutrition.fiber}g</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {recipe.notes && (
        <div className="bg-muted/20 rounded-2xl p-6">
          <h4 className="text-sm font-semibold mb-2">Chef's Notes</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{recipe.notes}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button onClick={handleCook} className="flex-1 rounded-2xl">
          <ChefHat className="h-4 w-4 mr-2" />
          Cook This Recipe
        </Button>
        <Button variant="outline" size="icon" className="rounded-2xl">
          <Edit className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" className="rounded-2xl text-muted-foreground">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}