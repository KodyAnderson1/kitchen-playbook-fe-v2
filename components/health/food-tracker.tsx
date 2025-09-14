"use client"

import { useState } from "react"
import { Utensils, Clock, MoreVertical, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AddFoodEntryModal } from "./add-food-entry-modal"
import type { FoodEntry } from "./health-diary"

interface FoodTrackerProps {
  entries: FoodEntry[]
  onDeleteEntry: (id: string) => void
  onAddEntry: (entry: Omit<FoodEntry, "id">) => void
}

export function FoodTracker({ entries, onDeleteEntry, onAddEntry }: FoodTrackerProps) {
  const [showAddModal, setShowAddModal] = useState(false)

  const getMealColor = (meal: string) => {
    switch (meal) {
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

  // Group entries by date
  const entriesByDate = entries.reduce(
    (acc, entry) => {
      if (!acc[entry.date]) {
        acc[entry.date] = []
      }
      acc[entry.date].push(entry)
      return acc
    },
    {} as Record<string, FoodEntry[]>,
  )

  const sortedDates = Object.keys(entriesByDate).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  if (entries.length === 0) {
    return (
      <>
        <div className="bg-muted/10 rounded-2xl p-8 text-center hover:bg-muted/20 transition-all duration-200">
          <Utensils className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium mb-2">No food entries yet</h3>
          <p className="text-sm text-muted-foreground mb-4">Start tracking your meals and nutrition</p>
          <Button onClick={() => setShowAddModal(true)} className="rounded-2xl">
            <Plus className="h-4 w-4 mr-2" />
            Log Food
          </Button>
        </div>

        <AddFoodEntryModal open={showAddModal} onOpenChange={setShowAddModal} onAddEntry={onAddEntry} />
      </>
    )
  }

  return (
    <>
      <div className="space-y-4">
        {sortedDates.map((date) => {
          const dayEntries = entriesByDate[date].sort((a, b) => a.time.localeCompare(b.time))
          const totalCalories = dayEntries.reduce((sum, entry) => sum + (entry.calories || 0), 0)

          return (
            <div key={date} className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">
                  {new Date(date).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })}
                </h4>
                <Badge variant="secondary" className="rounded-full px-3 py-1">{totalCalories} calories</Badge>
              </div>

              {dayEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="group bg-muted/10 rounded-2xl p-4 hover:bg-muted/20 transition-all duration-200 hover:scale-[1.01]"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h5 className="font-medium text-balance">{entry.food}</h5>
                        <Badge className={`${getMealColor(entry.meal)} rounded-full px-3 py-1`}>
                          {entry.meal}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {entry.time}
                        </div>
                        {entry.calories && <div>{entry.calories} cal</div>}
                      </div>

                      {entry.notes && <p className="text-sm text-muted-foreground mt-2 italic">{entry.notes}</p>}
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-xl">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onDeleteEntry(entry.id)} className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )
        })}
      </div>

      <AddFoodEntryModal open={showAddModal} onOpenChange={setShowAddModal} onAddEntry={onAddEntry} />
    </>
  )
}
