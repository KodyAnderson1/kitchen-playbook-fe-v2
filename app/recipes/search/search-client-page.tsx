"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Clock, Users, Star, Heart, X } from "lucide-react"
import Link from "next/link"

export default function RecipeSearchClient() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  const handleQuickAdd = () => {
    console.log("Quick add recipe clicked")
  }

  const filters = {
    difficulty: ["easy", "medium", "hard"],
    time: ["under-15", "15-30", "30-60", "over-60"],
    dietary: ["vegetarian", "vegan", "gluten-free", "dairy-free", "keto"],
    cuisine: ["italian", "asian", "mexican", "indian", "american"],
  }

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    )
  }

  const clearFilters = () => {
    setSelectedFilters([])
  }

  // Mock search results
  const searchResults = searchQuery.length > 2 ? [
    {
      id: "1",
      name: "Creamy Chicken Pasta",
      category: "dinner",
      prepTime: 15,
      cookTime: 25,
      servings: 4,
      difficulty: "medium",
      rating: 4.6,
      isFavorite: false,
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d30e?w=400&h=300&fit=crop&crop=center",
      description: "Rich and creamy pasta with tender chicken pieces",
    },
    {
      id: "2",
      name: "Chocolate Chip Pancakes",
      category: "breakfast",
      prepTime: 10,
      cookTime: 15,
      servings: 4,
      difficulty: "easy",
      rating: 4.8,
      isFavorite: true,
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop&crop=center",
      description: "Fluffy pancakes loaded with chocolate chips",
    },
  ] : []

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Search Recipes" showBack />

      <main className="p-4 max-w-md mx-auto space-y-6">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search recipes, ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-12"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="absolute right-1 top-1 h-8 w-8 p-0"
          >
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-muted/20 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Filters</h3>
              {selectedFilters.length > 0 && (
                <Button variant="outline" size="sm" onClick={clearFilters} className="rounded-xl">
                  Clear All
                </Button>
              )}
            </div>

            {Object.entries(filters).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-sm font-medium mb-2 capitalize">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <Badge
                      key={item}
                      variant={selectedFilters.includes(item) ? "default" : "outline"}
                      className="cursor-pointer capitalize text-sm px-3 py-1.5 rounded-full hover:scale-105 transition-transform duration-200"
                      onClick={() => toggleFilter(item)}
                    >
                      {item.replace("-", " ")}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Active Filters */}
        {selectedFilters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selectedFilters.map((filter) => (
              <Badge key={filter} variant="secondary" className="cursor-pointer">
                {filter.replace("-", " ")}
                <X
                  className="h-3 w-3 ml-1"
                  onClick={() => toggleFilter(filter)}
                />
              </Badge>
            ))}
          </div>
        )}

        {/* Quick Ingredient Search */}
        <div>
          <h3 className="font-semibold mb-3">Quick Ingredient Search</h3>
          <div className="grid grid-cols-3 gap-2">
            {["chicken", "pasta", "tomato", "cheese", "rice", "salmon"].map((ingredient) => (
              <Button
                key={ingredient}
                variant="outline"
                size="sm"
                onClick={() => setSearchQuery(ingredient)}
                className="capitalize rounded-xl hover:scale-105 transition-transform duration-200"
              >
                {ingredient}
              </Button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        {searchQuery.length > 2 && (
          <div>
            <h3 className="font-semibold mb-4">
              Results for "{searchQuery}" ({searchResults.length})
            </h3>
            <div className="space-y-6">
              {searchResults.map((recipe) => (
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
                            <h4 className="font-semibold text-base truncate group-hover:text-primary transition-colors">
                              {recipe.name}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                              {recipe.description}
                            </p>
                          </div>
                          <button className="p-2 -m-2 hover:bg-muted rounded-lg transition-colors">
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
                            <span className="text-xs px-2 py-1 rounded-full bg-secondary/50 capitalize">
                              {recipe.category}
                            </span>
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
          </div>
        )}

        {/* Recent Searches */}
        {searchQuery.length === 0 && (
          <div className="bg-muted/20 rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Recent Searches</h3>
            <div className="space-y-2">
              {["pasta", "chicken", "desserts"].map((search) => (
                <div key={search} className="group cursor-pointer">
                  <div
                    onClick={() => setSearchQuery(search)}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-all duration-200 hover:scale-[1.02]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Search className="h-4 w-4 text-primary" />
                    </div>
                    <span className="font-medium capitalize group-hover:text-primary transition-colors">
                      {search}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <BottomNavigation activeTab="recipes" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}