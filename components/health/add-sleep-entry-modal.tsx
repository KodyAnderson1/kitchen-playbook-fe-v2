"use client"

import type React from "react"

import { useState } from "react"
import { ResponsiveModal } from "@/components/ui/responsive-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { SleepEntry } from "./health-diary"

interface AddSleepEntryModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddEntry: (entry: Omit<SleepEntry, "id">) => void
  embedded?: boolean
}

export function AddSleepEntryModal({ open, onOpenChange, onAddEntry, embedded = false }: AddSleepEntryModalProps) {
  const [formData, setFormData] = useState<Omit<SleepEntry, "id">>({
    date: new Date().toISOString().split("T")[0],
    bedtime: "23:00",
    wakeTime: "07:00",
    duration: 8,
    quality: 3,
    notes: "",
  })

  const calculateDuration = (bedtime: string, wakeTime: string) => {
    const bed = new Date(`2000-01-01T${bedtime}:00`)
    let wake = new Date(`2000-01-01T${wakeTime}:00`)

    // If wake time is earlier than bedtime, assume it's the next day
    if (wake < bed) {
      wake = new Date(`2000-01-02T${wakeTime}:00`)
    }

    const diffMs = wake.getTime() - bed.getTime()
    const diffHours = diffMs / (1000 * 60 * 60)
    return Math.round(diffHours * 10) / 10 // Round to 1 decimal place
  }

  const handleTimeChange = (field: "bedtime" | "wakeTime", value: string) => {
    const newFormData = { ...formData, [field]: value }
    const duration = calculateDuration(
      field === "bedtime" ? value : formData.bedtime,
      field === "wakeTime" ? value : formData.wakeTime,
    )
    setFormData({ ...newFormData, duration })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAddEntry({
      ...formData,
      notes: formData.notes || undefined,
    })

    // Reset form
    setFormData({
      date: new Date().toISOString().split("T")[0],
      bedtime: "23:00",
      wakeTime: "07:00",
      duration: 8,
      quality: 3,
      notes: "",
    })

    if (!embedded) {
      onOpenChange(false)
    }
  }

  const content = (
    <form onSubmit={handleSubmit} className="space-y-4">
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

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="bedtime">Bedtime</Label>
          <Input
            id="bedtime"
            type="time"
            value={formData.bedtime}
            onChange={(e) => handleTimeChange("bedtime", e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="wakeTime">Wake Time</Label>
          <Input
            id="wakeTime"
            type="time"
            value={formData.wakeTime}
            onChange={(e) => handleTimeChange("wakeTime", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="duration">Duration (hours)</Label>
          <Input
            id="duration"
            type="number"
            min="0"
            max="24"
            step="0.1"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: Number.parseFloat(e.target.value) || 0 })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="quality">Sleep Quality</Label>
          <Select
            value={formData.quality.toString()}
            onValueChange={(value) =>
              setFormData({ ...formData, quality: Number.parseInt(value) as 1 | 2 | 3 | 4 | 5 })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 - Very Poor</SelectItem>
              <SelectItem value="2">2 - Poor</SelectItem>
              <SelectItem value="3">3 - Fair</SelectItem>
              <SelectItem value="4">4 - Good</SelectItem>
              <SelectItem value="5">5 - Excellent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes (Optional)</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="How did you sleep? Any factors affecting your sleep?"
          rows={3}
        />
      </div>

      <div className="flex gap-3 pt-4">
        {!embedded && (
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancel
          </Button>
        )}
        <Button type="submit" className="flex-1">
          Log Sleep
        </Button>
      </div>
    </form>
  )

  if (embedded) {
    return <div className="space-y-4">{content}</div>
  }

  return (
    <ResponsiveModal open={open} onOpenChange={onOpenChange} title="Log Sleep Entry" description="Record your sleep patterns and quality">
      {content}
    </ResponsiveModal>
  )
}
