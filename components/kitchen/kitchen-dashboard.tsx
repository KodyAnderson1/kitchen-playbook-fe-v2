"use client"

import { useState } from "react"
import {
  Package2,
  AlertTriangle,
  Calendar,
  Refrigerator,
  ChefHat,
  ShoppingCart,
  Search,
  Plus,
  TrendingUp,
  Clock,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface KitchenItem {
  id: string
  name: string
  category: string
  quantity: number
  unit: string
  expiryDate?: string
  location: string
  lowStockThreshold: number
}

const mockItems: KitchenItem[] = [
  {
    id: "1",
    name: "Organic Milk",
    category: "Dairy",
    quantity: 2,
    unit: "bottles",
    expiryDate: "2024-01-15",
    location: "Refrigerator",
    lowStockThreshold: 1,
  },
  {
    id: "2",
    name: "Whole Wheat Bread",
    category: "Bakery",
    quantity: 1,
    unit: "loaf",
    expiryDate: "2024-01-12",
    location: "Pantry",
    lowStockThreshold: 1,
  },
  {
    id: "3",
    name: "Free Range Eggs",
    category: "Dairy",
    quantity: 6,
    unit: "pieces",
    expiryDate: "2024-01-20",
    location: "Refrigerator",
    lowStockThreshold: 12,
  },
  {
    id: "4",
    name: "Olive Oil",
    category: "Condiments",
    quantity: 1,
    unit: "bottle",
    location: "Pantry",
    lowStockThreshold: 1,
  },
  {
    id: "5",
    name: "Bananas",
    category: "Fruits",
    quantity: 8,
    unit: "pieces",
    expiryDate: "2024-01-14",
    location: "Counter",
    lowStockThreshold: 3,
  },
]

export function KitchenDashboard() {
  const [items] = useState<KitchenItem[]>(mockItems)

  const lowStockItems = items.filter((item) => item.quantity <= item.lowStockThreshold)
  const expiringItems = items.filter((item) => {
    if (!item.expiryDate) return false
    const expiryDate = new Date(item.expiryDate)
    const today = new Date()
    const threeDaysFromNow = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000)
    return expiryDate <= threeDaysFromNow
  })

  const totalItems = items.length
  const itemsByLocation = items.reduce((acc, item) => {
    acc[item.location] = (acc[item.location] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const quickActions = [
    {
      icon: Plus,
      label: "Add Item",
      description: "Quick add new items",
      color: "bg-blue-500",
      action: () => console.log("Add item")
    },
    {
      icon: Search,
      label: "Find Item",
      description: "Search your inventory",
      color: "bg-green-500",
      href: "/kitchen/inventory"
    },
    {
      icon: ShoppingCart,
      label: "Shopping List",
      description: "Items to buy",
      color: "bg-purple-500",
      href: "/kitchen/inventory"
    },
    {
      icon: ChefHat,
      label: "Recipe Ideas",
      description: "What can I cook?",
      color: "bg-orange-500",
      href: "/recipes"
    }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white dark:bg-background rounded-2xl flex items-center justify-center shadow-sm">
            <Package2 className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Kitchen Inventory</h2>
            <p className="text-sm text-muted-foreground">Managing {totalItems} items</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Keep track of what's in your kitchen, get alerts for expiring items, and never run out of essentials.
        </p>
      </div>


      {/* Alerts Section */}
      {(lowStockItems.length > 0 || expiringItems.length > 0) && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">⚠️ Needs Attention</h3>

          {lowStockItems.length > 0 && (
            <div className="bg-red-50 dark:bg-red-950/10 rounded-2xl p-4 hover:scale-[1.01] transition-all duration-200">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">Low Stock ({lowStockItems.length})</h4>
                  <div className="flex flex-wrap gap-2">
                    {lowStockItems.slice(0, 3).map((item) => (
                      <Badge key={item.id} variant="outline" className="text-xs border-red-200 text-red-700">
                        {item.name}
                      </Badge>
                    ))}
                    {lowStockItems.length > 3 && (
                      <Badge variant="outline" className="text-xs border-red-200 text-red-700">
                        +{lowStockItems.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {expiringItems.length > 0 && (
            <div className="bg-orange-50 dark:bg-orange-950/10 rounded-2xl p-4 hover:scale-[1.01] transition-all duration-200">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-orange-800 dark:text-orange-200 mb-2">Expiring Soon ({expiringItems.length})</h4>
                  <div className="flex flex-wrap gap-2">
                    {expiringItems.slice(0, 3).map((item) => (
                      <Badge key={item.id} variant="outline" className="text-xs border-orange-200 text-orange-700">
                        {item.name}
                      </Badge>
                    ))}
                    {expiringItems.length > 3 && (
                      <Badge variant="outline" className="text-xs border-orange-200 text-orange-700">
                        +{expiringItems.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quick Actions */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">🚀 Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action) => (
            <div key={action.label}>
              {action.href ? (
                <Link href={action.href}>
                  <div className="group cursor-pointer">
                    <div className="bg-muted/10 rounded-2xl p-4 hover:bg-muted/20 transition-all duration-200 hover:scale-[1.02]">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 ${action.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <action.icon className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <h4 className="font-medium group-hover:text-primary transition-colors">{action.label}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{action.description}</p>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="group cursor-pointer" onClick={action.action}>
                  <div className="bg-muted/10 rounded-2xl p-4 hover:bg-muted/20 transition-all duration-200 hover:scale-[1.02]">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 ${action.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <action.icon className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <h4 className="font-medium group-hover:text-primary transition-colors">{action.label}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{action.description}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Locations Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">📍 Storage Locations</h3>
          <Link href="/kitchen/inventory">
            <Button variant="ghost" size="sm" className="text-sm rounded-xl">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="space-y-3">
          {Object.entries(itemsByLocation).map(([location, count]) => (
            <div key={location} className="group cursor-pointer">
              <div className="flex items-center justify-between p-4 bg-muted/10 rounded-2xl hover:bg-muted/20 transition-all duration-200 hover:scale-[1.01]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Refrigerator className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium group-hover:text-primary transition-colors">{location}</span>
                </div>
                <Badge variant="secondary" className="rounded-full px-3 py-1">
                  {count} items
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">⏰ Recent Activity</h3>
        <div className="bg-muted/10 rounded-2xl p-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Last updated 2 hours ago</span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="text-sm">• Added Organic Milk to Refrigerator</div>
            <div className="text-sm">• Updated Banana quantity</div>
            <div className="text-sm">• Removed expired Yogurt</div>
          </div>
        </div>
      </div>

      {/* Full Inventory Link */}
      <Link href="/kitchen/inventory">
        <div className="bg-primary/5 border-2 border-dashed border-primary/20 rounded-2xl p-6 text-center hover:bg-primary/10 hover:border-primary/30 transition-all duration-200 cursor-pointer">
          <Package2 className="h-8 w-8 text-primary mx-auto mb-3" />
          <h4 className="font-medium text-primary mb-2">View Full Inventory</h4>
          <p className="text-sm text-muted-foreground">Access detailed item management, search, and filters</p>
        </div>
      </Link>
    </div>
  )
}