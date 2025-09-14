"use client"

import { Moon, Utensils, Heart, TrendingUp } from "lucide-react"
import type { SleepEntry, FoodEntry, HealthMetric } from "./health-diary"

interface HealthStatsProps {
  sleepEntries: SleepEntry[]
  foodEntries: FoodEntry[]
  healthMetrics: HealthMetric[]
}

export function HealthStats({ sleepEntries, foodEntries, healthMetrics }: HealthStatsProps) {
  const recentSleepEntries = sleepEntries.slice(0, 7) // Last 7 days
  const todaysFoodEntries = foodEntries.filter((entry) => entry.date === new Date().toISOString().split("T")[0])

  const averageSleep =
    recentSleepEntries.length > 0
      ? recentSleepEntries.reduce((sum, entry) => sum + entry.duration, 0) / recentSleepEntries.length
      : 0

  const averageSleepQuality =
    recentSleepEntries.length > 0
      ? recentSleepEntries.reduce((sum, entry) => sum + entry.quality, 0) / recentSleepEntries.length
      : 0

  const todaysCalories = todaysFoodEntries.reduce((sum, entry) => sum + (entry.calories || 0), 0)

  const recentWeight = healthMetrics
    .filter((metric) => metric.type === "weight")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]

  const stats = [
    {
      title: "Avg Sleep",
      value: `${averageSleep.toFixed(1)}h`,
      subtitle: "Last 7 days",
      icon: Moon,
      color: "text-chart-1",
    },
    {
      title: "Sleep Quality",
      value: `${averageSleepQuality.toFixed(1)}/5`,
      subtitle: "Average rating",
      icon: TrendingUp,
      color: "text-chart-2",
    },
    {
      title: "Today's Calories",
      value: todaysCalories,
      subtitle: `${todaysFoodEntries.length} meals logged`,
      icon: Utensils,
      color: "text-chart-3",
    },
    {
      title: "Current Weight",
      value: recentWeight ? `${recentWeight.value}${recentWeight.unit}` : "N/A",
      subtitle: recentWeight ? new Date(recentWeight.date).toLocaleDateString() : "No data",
      icon: Heart,
      color: "text-chart-4",
    },
  ]

  return (
    <section>
      <h2 className="text-lg font-semibold mb-3 text-balance">Health Overview</h2>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-muted/20 rounded-2xl p-4 hover:bg-muted/30 transition-all duration-200 hover:scale-[1.01]"
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`h-5 w-5 ${stat.color}`} />
                <span className="text-2xl font-bold">{stat.value}</span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-balance">{stat.title}</p>
                <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-muted/10 rounded-2xl p-6 hover:bg-muted/20 transition-all duration-200">
        <h3 className="text-base font-semibold mb-4">Weekly Summary</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium">Sleep Entries</p>
            <p className="text-2xl font-bold text-primary">{recentSleepEntries.length}</p>
          </div>
          <div>
            <p className="font-medium">Food Entries</p>
            <p className="text-2xl font-bold text-primary">{foodEntries.length}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
