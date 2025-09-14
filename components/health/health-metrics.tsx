"use client"

import { useState } from "react"
import { Heart, Activity, Thermometer, Scale, Smile, MoreVertical, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AddHealthMetricModal } from "./add-health-metric-modal"
import type { HealthMetric } from "./health-diary"

interface HealthMetricsProps {
  metrics: HealthMetric[]
  onDeleteMetric: (id: string) => void
  onAddMetric: (metric: Omit<HealthMetric, "id">) => void
}

export function HealthMetrics({ metrics, onDeleteMetric, onAddMetric }: HealthMetricsProps) {
  const [showAddModal, setShowAddModal] = useState(false)

  const getMetricIcon = (type: string) => {
    switch (type) {
      case "weight":
        return Scale
      case "blood_pressure":
        return Heart
      case "heart_rate":
        return Activity
      case "temperature":
        return Thermometer
      case "mood":
        return Smile
      default:
        return Heart
    }
  }

  const getMetricLabel = (type: string) => {
    switch (type) {
      case "weight":
        return "Weight"
      case "blood_pressure":
        return "Blood Pressure"
      case "heart_rate":
        return "Heart Rate"
      case "temperature":
        return "Temperature"
      case "mood":
        return "Mood"
      default:
        return type
    }
  }

  const getMoodText = (value: string) => {
    const mood = Number.parseInt(value)
    switch (mood) {
      case 5:
        return "Excellent"
      case 4:
        return "Good"
      case 3:
        return "Okay"
      case 2:
        return "Poor"
      case 1:
        return "Very Poor"
      default:
        return value
    }
  }

  // Group metrics by date
  const metricsByDate = metrics.reduce(
    (acc, metric) => {
      if (!acc[metric.date]) {
        acc[metric.date] = []
      }
      acc[metric.date].push(metric)
      return acc
    },
    {} as Record<string, HealthMetric[]>,
  )

  const sortedDates = Object.keys(metricsByDate).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  if (metrics.length === 0) {
    return (
      <>
        <div className="bg-muted/10 rounded-2xl p-8 text-center hover:bg-muted/20 transition-all duration-200">
          <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium mb-2">No health metrics yet</h3>
          <p className="text-sm text-muted-foreground mb-4">Start tracking your health data</p>
          <Button onClick={() => setShowAddModal(true)} className="rounded-2xl">
            <Plus className="h-4 w-4 mr-2" />
            Add Metric
          </Button>
        </div>

        <AddHealthMetricModal open={showAddModal} onOpenChange={setShowAddModal} onAddMetric={onAddMetric} />
      </>
    )
  }

  return (
    <>
      <div className="space-y-4">
        {sortedDates.map((date) => {
          const dayMetrics = metricsByDate[date]

          return (
            <div key={date} className="space-y-3">
              <h4 className="font-medium">
                {new Date(date).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </h4>

              {dayMetrics.map((metric) => {
                const Icon = getMetricIcon(metric.type)
                const displayValue = metric.type === "mood" ? getMoodText(metric.value) : metric.value

                return (
                  <div
                    key={metric.id}
                    className="group bg-muted/10 rounded-2xl p-4 hover:bg-muted/20 transition-all duration-200 hover:scale-[1.01]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className="h-4 w-4 text-primary group-hover:scale-110 transition-transform duration-300" />
                          <h5 className="font-medium">{getMetricLabel(metric.type)}</h5>
                          <Badge variant="secondary" className="rounded-full px-3 py-1">
                            {displayValue}
                            {metric.unit && ` ${metric.unit}`}
                          </Badge>
                        </div>

                        {metric.notes && <p className="text-sm text-muted-foreground italic">{metric.notes}</p>}
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-xl">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onDeleteMetric(metric.id)} className="text-destructive">
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>

      <AddHealthMetricModal open={showAddModal} onOpenChange={setShowAddModal} onAddMetric={onAddMetric} />
    </>
  )
}
