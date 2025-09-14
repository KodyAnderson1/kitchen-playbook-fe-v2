"use client"

import { Shirt, TrendingUp, DollarSign, Calendar } from "lucide-react"
import type { ClothingItem } from "./wardrobe-inventory"

interface WardrobeStatsProps {
  items: ClothingItem[]
}

export function WardrobeStats({ items }: WardrobeStatsProps) {
  const totalItems = items.length
  const totalValue = items.reduce((sum, item) => sum + (item.cost || 0), 0)
  const totalWears = items.reduce((sum, item) => sum + item.wearCount, 0)
  const averageWears = totalItems > 0 ? Math.round(totalWears / totalItems) : 0

  const mostWornItem = items.reduce((prev, current) => (prev.wearCount > current.wearCount ? prev : current), items[0])

  const leastWornItems = items.filter((item) => item.wearCount === 0).length

  const categoryBreakdown = items.reduce(
    (acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const topCategory = Object.entries(categoryBreakdown).sort(([, a], [, b]) => b - a)[0]

  const stats = [
    {
      title: "Total Items",
      value: totalItems,
      icon: Shirt,
      color: "text-chart-1",
    },
    {
      title: "Total Value",
      value: `$${totalValue}`,
      icon: DollarSign,
      color: "text-chart-2",
    },
    {
      title: "Avg Wears",
      value: averageWears,
      icon: TrendingUp,
      color: "text-chart-3",
    },
    {
      title: "Never Worn",
      value: leastWornItems,
      icon: Calendar,
      color: "text-chart-4",
    },
  ]

  return (
    <section>
      <h2 className="text-lg font-semibold mb-3 text-balance">Wardrobe Overview</h2>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-muted/20 rounded-2xl p-4 text-center">
              <Icon className={`h-5 w-5 ${stat.color} mx-auto mb-2`} />
              <div className="text-lg font-semibold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.title}</div>
            </div>
          )
        })}
      </div>

      <div className="bg-muted/20 rounded-2xl p-6">
        <h3 className="text-base font-semibold mb-4">Wardrobe Insights</h3>
        <div className="space-y-3">
          {mostWornItem && (
            <div className="flex items-center justify-between text-sm">
              <span>Most worn item:</span>
              <span className="font-medium">
                {mostWornItem.name} ({mostWornItem.wearCount} wears)
              </span>
            </div>
          )}
          {topCategory && (
            <div className="flex items-center justify-between text-sm">
              <span>Largest category:</span>
              <span className="font-medium">
                {topCategory[0]} ({topCategory[1]} items)
              </span>
            </div>
          )}
          <div className="flex items-center justify-between text-sm">
            <span>Cost per wear:</span>
            <span className="font-medium">${totalWears > 0 ? (totalValue / totalWears).toFixed(2) : "0.00"}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
