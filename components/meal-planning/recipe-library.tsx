"use client"

import { useState } from "react"
import { Search, Clock, Users, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Meal {
  id: string
  name: string
  type: "breakfast" | "lunch" | "dinner" | "snack"
  date: string
  prepTime: number
  servings: number
  ingredients: string[]
  instructions?: string[]
  calories?: number
  tags: string[]
}

interface RecipeLibraryProps {
  meals: Meal[]
  onAddToMealPlan: (meal: Omit<Meal, "id">) => void
}

const sampleRecipes: Omit<Meal, "id" | "date">[] = [
  {
    name: "Mediterranean Quinoa Bowl",
    type: "lunch",
    prepTime: 20,
    servings: 2,
    ingredients: ["Quinoa", "Cucumber", "Cherry tomatoes", "Feta cheese", "Olives", "Olive oil", "Lemon"],
    calories: 380,
    tags: ["healthy", "vegetarian", "mediterranean"],
  },
  {
    name: "Banana Protein Smoothie",
    type: "breakfast",
    prepTime: 5,
    servings: 1,
    ingredients: ["Banana", "Protein powder", "Almond milk", "Peanut butter", "Honey"],
    calories: 290,
    tags: ["quick", "protein", "smoothie"],
  },
  {
    name: "Herb-Crusted Salmon",
    type: "dinner",
    prepTime: 35,
    servings: 4,
    ingredients: ["Salmon fillets", "Fresh herbs", "Breadcrumbs", "Lemon", "Garlic", "Olive oil"],
    calories: 420,
    tags: ["seafood", "healthy", "omega-3"],
  },
]

export function RecipeLibrary({ meals, onAddToMealPlan }: RecipeLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  // Combine user's meals (as recipes) with sample recipes
  const allRecipes = [
    ...sampleRecipes,
    ...meals.map((meal) => ({
      name: meal.name,
      type: meal.type,
      prepTime: meal.prepTime,
      servings: meal.servings,
      ingredients: meal.ingredients,
      calories: meal.calories,
      tags: meal.tags,
    })),
  ]

  const filteredRecipes = allRecipes.filter((recipe) => {
    const matchesSearch =
      recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesType = selectedType === "all" || recipe.type === selectedType
    return matchesSearch && matchesType
  })

  const handleAddToMealPlan = (recipe: Omit<Meal, "id" | "date">) => {
    onAddToMealPlan({
      ...recipe,
      date: selectedDate,
    })
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="breakfast">Breakfast</SelectItem>
            <SelectItem value="lunch">Lunch</SelectItem>
            <SelectItem value="dinner">Dinner</SelectItem>
            <SelectItem value="snack">Snack</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Date Selector for Adding to Meal Plan */}
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium">Add to date:</label>
        <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="w-auto" />
      </div>

      {/* Recipe Grid */}
      <div className="space-y-3">
        {filteredRecipes.length === 0 ? (
          <div className="bg-muted/20 rounded-2xl p-8 text-center">
            <p className="text-muted-foreground">No recipes found matching your criteria.</p>
          </div>
        ) : (
          filteredRecipes.map((recipe, index) => (
            <div key={`${recipe.name}-${index}`} className="group bg-muted/20 rounded-2xl p-4 hover:bg-muted/30 hover:scale-[1.01] transition-all duration-200">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium text-balance group-hover:text-primary transition-colors">{recipe.name}</h3>
                    <Badge variant="secondary" className="capitalize text-xs rounded-full px-3 py-1">
                      {recipe.type}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {recipe.prepTime} min
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {recipe.servings} servings
                    </div>
                    {recipe.calories && <div>{recipe.calories} cal</div>}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-2">
                    {recipe.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs rounded-full px-3 py-1">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="text-sm">
                    <p className="font-medium mb-1">Ingredients:</p>
                    <p className="text-muted-foreground">
                      {recipe.ingredients.slice(0, 4).join(", ")}
                      {recipe.ingredients.length > 4 && ` +${recipe.ingredients.length - 4} more`}
                    </p>
                  </div>
                </div>

                <Button onClick={() => handleAddToMealPlan(recipe)} size="sm" className="ml-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
