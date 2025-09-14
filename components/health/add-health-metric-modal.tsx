"use client"

import type React from "react"

import { useState } from "react"
import { ResponsiveModal } from "@/components/ui/responsive-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { HealthMetric } from "./health-diary"

interface AddHealthMetricModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddMetric: (metric: Omit<HealthMetric, "id">) => void
  embedded?: boolean
}

const metricTypes = [
  { value: "weight", label: "Weight", unit: "kg" },
  { value: "blood_pressure", label: "Blood Pressure", unit: "mmHg" },
  { value: "heart_rate", label: "Heart Rate", unit: "bpm" },
  { value: "temperature", label: "Temperature", unit: "°C" },
  { value: "mood", label: "Mood", unit: "" },
]

export function AddHealthMetricModal({ open, onOpenChange, onAddMetric, embedded = false }: AddHealthMetricModalProps) {
  const [formData, setFormData] = useState<Omit<HealthMetric, "id">>({
    date: new Date().toISOString().split("T")[0],
    type: "weight",
    value: "",
    unit: "kg",
    notes: "",
  })

  const handleTypeChange = (type: string) => {
    const metricType = metricTypes.find((m) => m.value === type)
    setFormData({
      ...formData,
      type: type as any,
      unit: metricType?.unit || "",
      value: "",
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.value) return

    onAddMetric({
      ...formData,
      unit: formData.unit || undefined,
      notes: formData.notes || undefined,
    })

    // Reset form
    setFormData({
      date: new Date().toISOString().split("T")[0],
      type: "weight",
      value: "",
      unit: "kg",
      notes: "",
    })

    if (!embedded) {
      onOpenChange(false)
    }
  }

  const renderValueInput = () => {
    if (formData.type === "mood") {
      return (
        <Select value={formData.value} onValueChange={(value) => setFormData({ ...formData, value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select mood" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1 - Very Poor</SelectItem>
            <SelectItem value="2">2 - Poor</SelectItem>
            <SelectItem value="3">3 - Okay</SelectItem>
            <SelectItem value="4">4 - Good</SelectItem>
            <SelectItem value="5">5 - Excellent</SelectItem>
          </SelectContent>
        </Select>
      )
    }

    if (formData.type === "blood_pressure") {
      return (
        <Input
          value={formData.value}
          onChange={(e) => setFormData({ ...formData, value: e.target.value })}
          placeholder="e.g., 120/80"
          required
        />
      )
    }

    return (
      <Input
        type="number"
        step="0.1"
        value={formData.value}
        onChange={(e) => setFormData({ ...formData, value: e.target.value })}
        placeholder={`Enter ${metricTypes.find((m) => m.value === formData.type)?.label.toLowerCase()}`}
        required
      />
    )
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

      <div className="space-y-2">
        <Label htmlFor="type">Metric Type</Label>
        <Select value={formData.type} onValueChange={handleTypeChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {metricTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="value">Value {formData.unit && `(${formData.unit})`} *</Label>
        {renderValueInput()}
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes (Optional)</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Any additional context or observations"
          rows={3}
        />
      </div>

      <div className="flex gap-3 pt-4">
        {!embedded && (
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancel
          </Button>
        )}
        <Button type="submit" className="flex-1" disabled={!formData.value}>
          Add Metric
        </Button>
      </div>
    </form>
  )

  if (embedded) {
    return <div className="space-y-4">{content}</div>
  }

  return (
    <ResponsiveModal open={open} onOpenChange={onOpenChange} title="Add Health Metric" description="Record health measurements and metrics">
      {content}
    </ResponsiveModal>
  )
}
