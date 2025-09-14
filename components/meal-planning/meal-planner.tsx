"use client"

import { useState } from "react"
import { Calendar, Plus, ChefHat, Clock, Users, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { WeeklyCalendar } from "./weekly-calendar"
import { AddMealModal } from "./add-meal-modal"
import { RecipeLibrary } from "./recipe-library"
import { ShoppingListGenerator } from "./shopping-list-generator"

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

const mockMeals: Meal[] = [
  {
    id: "1",
    name: "Overnight Oats",
    type: "breakfast",
    date: "2024-01-15",
    prepTime: 5,
    servings: 2,
    ingredients: ["Rolled oats", "Greek yogurt", "Honey", "Berries", "Chia seeds"],
    calories: 320,
    tags: ["healthy", "quick", "make-ahead"],
  },
  {
    id: "2",
    name: "Grilled Chicken Salad",
    type: "lunch",
    date: "2024-01-15",
    prepTime: 25,
    servings: 4,
    ingredients: ["Chicken breast", "Mixed greens", "Cherry tomatoes", "Cucumber", "Olive oil"],
    calories: 280,
    tags: ["protein", "low-carb", "fresh"],
  },
  {
    id: "3",
    name: "Spaghetti Bolognese",
    type: "dinner",
    date: "2024-01-15",
    prepTime: 45,
    servings: 6,
    ingredients: ["Ground beef", "Spaghetti", "Tomato sauce", "Onion", "Garlic", "Herbs"],
    calories: 520,
    tags: ["comfort-food", "family-friendly"],
  },
  {
    id: "4",
    name: "Avocado Toast",
    type: "breakfast",
    date: "2024-01-16",
    prepTime: 10,
    servings: 1,
    ingredients: ["Whole grain bread", "Avocado", "Lemon", "Salt", "Pepper"],
    calories: 250,
    tags: ["quick", "vegetarian"],
  },
]

export function MealPlanner() {
  const [meals, setMeals] = useState<Meal[]>(mockMeals)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [showAddModal, setShowAddModal] = useState(false)

  const todaysMeals = meals.filter((meal) => meal.date === selectedDate)
  const weeklyMeals = meals.filter((meal) => {
    const mealDate = new Date(meal.date)
    const today = new Date(selectedDate)
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - today.getDay())
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekStart.getDate() + 6)
    return mealDate >= weekStart && mealDate <= weekEnd
  })

  const handleAddMeal = (newMeal: Omit<Meal, "id">) => {
    const meal: Meal = {
      ...newMeal,
      id: Date.now().toString(),
    }
    setMeals([...meals, meal])
    setShowAddModal(false)
  }

  const handleDeleteMeal = (mealId: string) => {
    setMeals(meals.filter((meal) => meal.id !== mealId))
  }

  const getMealTypeColor = (type: string) => {
    switch (type) {
      case "breakfast":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "lunch":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "dinner":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "snack":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }


  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Meal Planning</h2>

      {/* Weekly Calendar */}
      <WeeklyCalendar
        selectedDate={selectedDate}
        onDateSelect={setSelectedDate}
        meals={meals}
        getMealTypeColor={getMealTypeColor}
      />

      {/* Today's Meals */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium">
            Meals for{" "}
            {new Date(selectedDate).toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </h3>
          <Button onClick={() => setShowAddModal(true)} size="sm" className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Add Meal
          </Button>
        </div>

        {todaysMeals.length === 0 ? (
          <div className="bg-muted/20 rounded-2xl p-8 text-center">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2">No meals planned</h3>
            <p className="text-sm text-muted-foreground mb-4">Start planning your meals for this day</p>
            <Button onClick={() => setShowAddModal(true)} className="rounded-2xl">
              <Plus className="h-4 w-4 mr-2" />
              Add First Meal
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {["breakfast", "lunch", "dinner", "snack"].map((mealType) => {
              const mealsOfType = todaysMeals.filter((meal) => meal.type === mealType)
              if (mealsOfType.length === 0) return null

              return (
                <div key={mealType}>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2 capitalize">{mealType}</h4>
                  <div className="space-y-2">
                    {mealsOfType.map((meal) => (
                      <div key={meal.id} className="group bg-muted/20 rounded-2xl p-4 hover:bg-muted/30 hover:scale-[1.01] transition-all duration-200">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium text-balance group-hover:text-primary transition-colors">{meal.name}</h4>
                              <Badge className={`${getMealTypeColor(meal.type)} text-xs rounded-full px-3 py-1`}>{meal.type}</Badge>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {meal.prepTime} min
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {meal.servings} servings
                              </div>
                              {meal.calories && <div>{meal.calories} cal</div>}
                            </div>

                            <div className="flex flex-wrap gap-1 mb-2">
                              {meal.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs rounded-full px-3 py-1">
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <div className="text-sm">
                              <p className="font-medium mb-1">Ingredients:</p>
                              <p className="text-muted-foreground">
                                {meal.ingredients.slice(0, 3).join(", ")}
                                {meal.ingredients.length > 3 && ` +${meal.ingredients.length - 3} more`}
                              </p>
                            </div>
                          </div>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteMeal(meal.id)}
                            className="text-destructive hover:text-destructive rounded-xl group-hover:scale-110 transition-transform duration-300"
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* Weekly Summary */}
      <section>
        <div className="bg-muted/20 rounded-2xl p-6">
          <h3 className="text-base font-semibold mb-4">This Week's Summary</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-medium">Total Meals Planned</p>
              <p className="text-2xl font-bold text-primary">{weeklyMeals.length}</p>
            </div>
            <div>
              <p className="font-medium">Avg Prep Time</p>
              <p className="text-2xl font-bold text-primary">
                {weeklyMeals.length > 0
                  ? Math.round(weeklyMeals.reduce((acc, meal) => acc + meal.prepTime, 0) / weeklyMeals.length)
                  : 0}{" "}
                min
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Library Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Recipe Library</h2>
        <RecipeLibrary meals={meals} onAddToMealPlan={(meal) => handleAddMeal(meal)} />
      </section>

      {/* Shopping List Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Shopping List</h2>
        <ShoppingListGenerator meals={weeklyMeals} />
      </section>

      <AddMealModal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        onAddMeal={handleAddMeal}
        selectedDate={selectedDate}
      />
    </div>
  )
}
