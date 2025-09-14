"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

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

interface WeeklyCalendarProps {
  selectedDate: string
  onDateSelect: (date: string) => void
  meals: Meal[]
  getMealTypeColor: (type: string) => string
}

export function WeeklyCalendar({ selectedDate, onDateSelect, meals, getMealTypeColor }: WeeklyCalendarProps) {
  const getWeekDates = (date: string) => {
    const current = new Date(date)
    const week = []

    // Get start of week (Sunday)
    const startOfWeek = new Date(current)
    startOfWeek.setDate(current.getDate() - current.getDay())

    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek)
      day.setDate(startOfWeek.getDate() + i)
      week.push(day.toISOString().split("T")[0])
    }

    return week
  }

  const navigateWeek = (direction: "prev" | "next") => {
    const current = new Date(selectedDate)
    const newDate = new Date(current)
    newDate.setDate(current.getDate() + (direction === "next" ? 7 : -7))
    onDateSelect(newDate.toISOString().split("T")[0])
  }

  const weekDates = getWeekDates(selectedDate)
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <div className="bg-muted/20 rounded-2xl p-4">
      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="sm" className="rounded-xl hover:scale-110 transition-transform duration-300" onClick={() => navigateWeek("prev")}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h3 className="font-medium">
          {new Date(weekDates[0]).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </h3>
        <Button variant="ghost" size="sm" className="rounded-xl hover:scale-110 transition-transform duration-300" onClick={() => navigateWeek("next")}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {weekDates.map((date, index) => {
          const dayMeals = meals.filter((meal) => meal.date === date)
          const isSelected = date === selectedDate
          const isToday = date === new Date().toISOString().split("T")[0]

          return (
            <div key={date} className="min-h-[80px]">
              <Button
                variant={isSelected ? "default" : "ghost"}
                className={`w-full h-full p-2 flex flex-col items-start justify-start rounded-xl hover:scale-[1.02] transition-all duration-200 ${
                  isToday && !isSelected ? "ring-2 ring-primary ring-offset-2" : ""
                }`}
                onClick={() => onDateSelect(date)}
              >
                <div className="flex flex-col items-start w-full">
                  <div className="text-xs text-muted-foreground mb-1">{dayNames[index]}</div>
                  <div className="font-medium text-sm mb-1">{new Date(date).getDate()}</div>
                  <div className="flex flex-col gap-1 w-full">
                    {dayMeals.slice(0, 2).map((meal) => (
                      <div
                        key={meal.id}
                        className={`text-xs px-2 py-1 rounded-full truncate w-full ${getMealTypeColor(meal.type)}`}
                      >
                        {meal.name}
                      </div>
                    ))}
                    {dayMeals.length > 2 && (
                      <div className="text-xs text-muted-foreground">+{dayMeals.length - 2} more</div>
                    )}
                  </div>
                </div>
              </Button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
