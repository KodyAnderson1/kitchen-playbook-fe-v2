"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChefHat, Clock, Heart, TrendingUp } from "lucide-react"
import type { Recipe } from "./recipe-manager"

interface RecipeStatsProps {
  recipes: Recipe[]
}

export function RecipeStats({ recipes }: RecipeStatsProps) {
  const totalRecipes = recipes.length
  const favoriteRecipes = recipes.filter((r) => r.isFavorite).length
  const totalCookingTime = recipes.reduce((sum, recipe) => sum + recipe.prepTime + recipe.cookTime, 0)
  const averageCookingTime = totalRecipes > 0 ? Math.round(totalCookingTime / totalRecipes) : 0
  const totalTimesCooked = recipes.reduce((sum, recipe) => sum + recipe.timesCooked, 0)

  const mostCookedRecipe = recipes.reduce(
    (prev, current) => (current.timesCooked > prev.timesCooked ? current : prev),
    recipes[0] || { name: "None", timesCooked: 0 },
  )

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Recipes</CardTitle>
          <ChefHat className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalRecipes}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Favorites</CardTitle>
          <Heart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{favoriteRecipes}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Cook Time</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{averageCookingTime}m</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Times Cooked</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalTimesCooked}</div>
          {mostCookedRecipe.timesCooked > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              Most: {mostCookedRecipe.name} ({mostCookedRecipe.timesCooked}x)
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
