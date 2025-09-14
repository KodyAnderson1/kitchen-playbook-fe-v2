"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star, Heart, TrendingUp, Eye } from "lucide-react"
import Link from "next/link"

const popularRecipes = [
  {
    id: "1",
    name: "One-Pot Pasta Primavera",
    category: "dinner",
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "easy",
    rating: 4.9,
    views: 2847,
    saves: 394,
    trend: "rising",
    isFavorite: false,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d30e?w=400&h=300&fit=crop&crop=center",
    description: "Fresh vegetables and pasta cooked together in one pot",
  },
  {
    id: "2",
    name: "Air Fryer Chicken Wings",
    category: "dinner",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: "easy",
    rating: 4.8,
    views: 3621,
    saves: 512,
    trend: "hot",
    isFavorite: true,
    image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400&h=300&fit=crop&crop=center",
    description: "Crispy wings with perfect seasoning, no oil needed",
  },
  {
    id: "3",
    name: "Banana Bread Muffins",
    category: "dessert",
    prepTime: 15,
    cookTime: 18,
    servings: 12,
    difficulty: "easy",
    rating: 4.7,
    views: 1934,
    saves: 298,
    trend: "steady",
    isFavorite: false,
    image: "https://images.unsplash.com/photo-1626735836616-7af5ad7e98d0?w=400&h=300&fit=crop&crop=center",
    description: "Moist banana muffins perfect for breakfast or snacks",
  },
  {
    id: "4",
    name: "Mediterranean Bowl",
    category: "lunch",
    prepTime: 20,
    cookTime: 0,
    servings: 2,
    difficulty: "easy",
    rating: 4.6,
    views: 2156,
    saves: 367,
    trend: "rising",
    isFavorite: true,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&crop=center",
    description: "Fresh Mediterranean ingredients in a healthy bowl",
  },
]

export default function PopularRecipesClient() {
  const [timeFilter, setTimeFilter] = useState<"day" | "week" | "month">("week")

  const handleQuickAdd = () => {
    console.log("Quick add recipe clicked")
  }

  const handleToggleFavorite = (recipeId: string) => {
    console.log("Toggle favorite for recipe:", recipeId)
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "hot":
        return "🔥"
      case "rising":
        return "📈"
      default:
        return "📊"
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Popular Recipes" showBack />

      <main className="p-4 max-w-md mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Trending Now
            </h2>
            <p className="text-sm text-muted-foreground">
              Most popular recipes this {timeFilter}
            </p>
          </div>
          <div className="flex gap-2">
            {(["day", "week", "month"] as const).map((period) => (
              <Button
                key={period}
                variant={timeFilter === period ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeFilter(period)}
                className="capitalize"
              >
                {period}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {popularRecipes.map((recipe, index) => (
            <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
              <div className="group cursor-pointer">
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-all duration-200 hover:scale-[1.02]">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    </div>
                    <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-r from-primary to-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg">
                      #{index + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-base truncate group-hover:text-primary transition-colors">
                            {recipe.name}
                          </h3>
                          <span className="text-base">{getTrendIcon(recipe.trend)}</span>
                          {recipe.trend === "hot" && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full bg-red-100 text-red-800 font-medium">
                              Hot
                            </span>
                          )}
                          {recipe.trend === "rising" && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full bg-green-100 text-green-800 font-medium">
                              Rising
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {recipe.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-secondary/50 capitalize">
                            {recipe.category}
                          </span>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {recipe.views.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              {recipe.saves}
                            </div>
                          </div>
                        </div>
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
                            recipe.isFavorite ? "fill-red-500 text-red-500 hover:scale-110" : "text-muted-foreground hover:text-red-500"
                          } transition-all`}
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
                      <div className="ml-auto">
                        <span className="text-xs px-2 py-1 rounded-full bg-muted capitalize">
                          {recipe.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Categories Quick Access */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Popular Categories</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "Quick & Easy", count: 45 },
                { name: "Healthy", count: 38 },
                { name: "Comfort Food", count: 32 },
                { name: "Vegetarian", count: 28 },
              ].map((category) => (
                <Link key={category.name} href={`/recipes/categories/${category.name.toLowerCase().replace(" ", "-")}`}>
                  <div className="p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                    <p className="font-medium text-sm">{category.name}</p>
                    <p className="text-xs text-muted-foreground">{category.count} recipes</p>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <BottomNavigation activeTab="recipes" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}