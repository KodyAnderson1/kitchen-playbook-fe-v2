"use client"

import { useState } from "react"
import { Moon, Clock, Star, MoreVertical, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AddSleepEntryModal } from "./add-sleep-entry-modal"
import type { SleepEntry } from "./health-diary"

interface SleepTrackerProps {
  entries: SleepEntry[]
  onDeleteEntry: (id: string) => void
  onAddEntry: (entry: Omit<SleepEntry, "id">) => void
}

export function SleepTracker({ entries, onDeleteEntry, onAddEntry }: SleepTrackerProps) {
  const [showAddModal, setShowAddModal] = useState(false)

  const getQualityColor = (quality: number) => {
    if (quality >= 4) return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    if (quality >= 3) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
    return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
  }

  const getQualityText = (quality: number) => {
    switch (quality) {
      case 5:
        return "Excellent"
      case 4:
        return "Good"
      case 3:
        return "Fair"
      case 2:
        return "Poor"
      case 1:
        return "Very Poor"
      default:
        return "Unknown"
    }
  }

  if (entries.length === 0) {
    return (
      <>
        <div className="bg-muted/10 rounded-2xl p-8 text-center hover:bg-muted/20 transition-all duration-200">
          <Moon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium mb-2">No sleep entries yet</h3>
          <p className="text-sm text-muted-foreground mb-4">Start tracking your sleep patterns</p>
          <Button onClick={() => setShowAddModal(true)} className="rounded-2xl">
            <Plus className="h-4 w-4 mr-2" />
            Log Sleep
          </Button>
        </div>

        <AddSleepEntryModal open={showAddModal} onOpenChange={setShowAddModal} onAddEntry={onAddEntry} />
      </>
    )
  }

  return (
    <>
      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="group bg-muted/10 rounded-2xl p-4 hover:bg-muted/20 transition-all duration-200 hover:scale-[1.01]"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-medium">
                    {new Date(entry.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                    })}
                  </h3>
                  <Badge className={`${getQualityColor(entry.quality)} rounded-full px-3 py-1`}>
                    {getQualityText(entry.quality)}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Moon className="h-3 w-3" />
                      Bedtime: {entry.bedtime}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Wake: {entry.wakeTime}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Duration: {entry.duration}h
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      Quality: {entry.quality}/5
                    </div>
                  </div>

                  {entry.notes && <p className="text-muted-foreground italic">{entry.notes}</p>}
                </div>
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

      <AddSleepEntryModal open={showAddModal} onOpenChange={setShowAddModal} onAddEntry={onAddEntry} />
    </>
  )
}
