"use client"

import type React from "react"

import { useState } from "react"
import { ResponsiveModal } from "@/components/ui/responsive-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { FoodEntry } from "./health-diary"

interface AddFoodEntryModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddEntry: (entry: Omit<FoodEntry, "id">) => void
  embedded?: boolean
}

export function AddFoodEntryModal({ open, onOpenChange, onAddEntry, embedded = false }: AddFoodEntryModalProps) {
  const [formData, setFormData] = useState<Omit<FoodEntry, "id">>({
    date: new Date().toISOString().split("T")[0],
    time: new Date().toTimeString().slice(0, 5),
    meal: "breakfast",
    food: "",
    calories: undefined,
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.food) return

    onAddEntry({
      ...formData,
      calories: formData.calories || undefined,
      notes: formData.notes || undefined,
    })

    // Reset form
    setFormData({
      date: new Date().toISOString().split("T")[0],
      time: new Date().toTimeString().slice(0, 5),
      meal: "breakfast",
      food: "",
      calories: undefined,
      notes: "",
    })

    if (!embedded) {
      onOpenChange(false)
    }
  }

  const content = (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">Time</Label>
          <Input
            id="time"
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="meal">Meal Type</Label>
        <Select value={formData.meal} onValueChange={(value: any) => setFormData({ ...formData, meal: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="breakfast">Breakfast</SelectItem>
            <SelectItem value="lunch">Lunch</SelectItem>
            <SelectItem value="dinner">Dinner</SelectItem>
            <SelectItem value="snack">Snack</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="food">Food/Meal Description *</Label>
        <Input
          id="food"
          value={formData.food}
          onChange={(e) => setFormData({ ...formData, food: e.target.value })}
          placeholder="e.g., Grilled chicken salad with avocado"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="calories">Calories (Optional)</Label>
        <Input
          id="calories"
          type="number"
          min="0"
          value={formData.calories || ""}
          onChange={(e) => setFormData({ ...formData, calories: Number.parseInt(e.target.value) || undefined })}
          placeholder="e.g., 450"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes (Optional)</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="How did it taste? Any reactions?"
          rows={3}
        />
      </div>

      <div className="flex gap-3 pt-4">
        {!embedded && (
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancel
          </Button>
        )}
        <Button type="submit" className="flex-1" disabled={!formData.food}>
          Log Food
        </Button>
      </div>
    </form>
  )

  if (embedded) {
    return <div className="space-y-4">{content}</div>
  }

  return (
    <ResponsiveModal open={open} onOpenChange={onOpenChange} title="Log Food Entry" description="Track your meals and nutrition">
      {content}
    </ResponsiveModal>
  )
}
