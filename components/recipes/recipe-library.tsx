"use client"

import { useState } from "react"
import { Search, Clock, Users, ChefHat, Heart, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Recipe } from "./recipe-manager"

interface RecipeLibraryProps {
  recipes: Recipe[]
  onSelectRecipe: (recipe: Recipe) => void
  onCookRecipe: (recipeId: string) => void
  emptyMessage?: string
}

export function RecipeLibrary({ recipes, onSelectRecipe, onCookRecipe, emptyMessage }: RecipeLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  const filteredRecipes = recipes
    .filter((recipe) => {
      const matchesSearch =
        recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.ingredients.some((ing) => ing.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        recipe.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesType = selectedType === "all" || recipe.type === selectedType
      const matchesDifficulty = selectedDifficulty === "all" || recipe.difficulty === selectedDifficulty
      return matchesSearch && matchesType && matchesDifficulty
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return (b.rating || 0) - (a.rating || 0)
        case "prepTime":
          return a.prepTime - b.prepTime
        case "timesCooked":
          return b.timesCooked - a.timesCooked
        case "recent":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        default:
          return a.name.localeCompare(b.name)
      }
    })

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search recipes, ingredients, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="breakfast">Breakfast</SelectItem>
              <SelectItem value="lunch">Lunch</SelectItem>
              <SelectItem value="dinner">Dinner</SelectItem>
              <SelectItem value="snack">Snack</SelectItem>
              <SelectItem value="dessert">Dessert</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="prepTime">Prep Time</SelectItem>
              <SelectItem value="timesCooked">Most Cooked</SelectItem>
              <SelectItem value="recent">Recently Added</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="space-y-3">
        {filteredRecipes.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <ChefHat className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">{emptyMessage || "No recipes found matching your criteria."}</p>
            </CardContent>
          </Card>
        ) : (
          filteredRecipes.map((recipe) => (
            <Card key={recipe.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0" onClick={() => onSelectRecipe(recipe)}>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-medium text-balance">{recipe.name}</h3>
                      {recipe.isFavorite && <Heart className="h-4 w-4 text-red-500 fill-current" />}
                      <Badge variant="secondary" className="capitalize">
                        {recipe.type}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {recipe.difficulty}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {recipe.prepTime + recipe.cookTime} min
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {recipe.servings} servings
                      </div>
                      <div>{recipe.nutrition.calories} cal</div>
                      {recipe.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          {recipe.rating}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1 mb-2">
                      {recipe.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {recipe.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{recipe.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="text-sm">
                      <p className="text-muted-foreground">
                        {recipe.ingredients
                          .slice(0, 3)
                          .map((ing) => ing.name)
                          .join(", ")}
                        {recipe.ingredients.length > 3 && ` +${recipe.ingredients.length - 3} more`}
                      </p>
                    </div>

                    {recipe.timesCooked > 0 && (
                      <div className="text-xs text-muted-foreground mt-2">
                        Cooked {recipe.timesCooked} times • Last: {recipe.lastCooked}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 ml-4">
                    <Button
                      onClick={(e) => {
                        e.stopPropagation()
                        onCookRecipe(recipe.id)
                      }}
                      size="sm"
                    >
                      <ChefHat className="h-4 w-4 mr-1" />
                      Cook
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
