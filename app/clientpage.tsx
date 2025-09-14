"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Calendar, CheckSquare, Shirt, Heart, TrendingUp, AlertCircle, Clock } from "lucide-react"
import Link from "next/link"

export default function ClientHomePage() {
  const quickStats = [
    {
      title: "Kitchen Items",
      value: "127",
      change: "+12",
      icon: ChefHat,
      color: "text-chart-1",
      href: "/kitchen",
    },
    {
      title: "Meal Plans",
      value: "8",
      change: "+2",
      icon: Calendar,
      color: "text-chart-2",
      href: "/meal-planning",
    },
    {
      title: "Pending Tasks",
      value: "5",
      change: "-3",
      icon: CheckSquare,
      color: "text-chart-3",
      href: "/tasks",
    },
    {
      title: "Wardrobe Items",
      value: "89",
      change: "+7",
      icon: Shirt,
      color: "text-chart-4",
      href: "/wardrobe",
    },
  ]

  const recentActivity = [
    {
      title: "Added Organic Milk",
      category: "Kitchen",
      time: "2 hours ago",
      type: "added",
      href: "/kitchen",
    },
    {
      title: "Completed Weekly Meal Prep",
      category: "Meal Planning",
      time: "4 hours ago",
      type: "completed",
      href: "/meal-planning",
    },
    {
      title: "Low Stock Alert: Eggs",
      category: "Kitchen",
      time: "6 hours ago",
      type: "alert",
      href: "/kitchen",
    },
    {
      title: "Logged Sleep: 7.5 hours",
      category: "Health",
      time: "8 hours ago",
      type: "logged",
      href: "/health",
    },
  ]

  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Household Manager" notificationCount={3} />

      <main className="p-4 mx-auto space-y-6">
        {/* Quick Stats Grid */}
        <section>
          <h2 className="text-lg font-semibold mb-3 text-balance">Overview</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Link key={index} href={stat.href} className="group">
                  <div className="bg-muted/20 rounded-2xl p-4 hover:bg-muted/30 hover:scale-[1.02] transition-all duration-200">
                    <div className="flex items-center justify-between mb-2">
                      <Icon className={`h-5 w-5 ${stat.color} group-hover:scale-110 transition-transform duration-300`} />
                      <Badge variant="secondary" className="text-xs rounded-full px-3 py-1">
                        {stat.change}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold group-hover:text-primary transition-colors">{stat.value}</p>
                      <p className="text-sm text-muted-foreground text-balance">{stat.title}</p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="text-lg font-semibold mb-3 text-balance">Recent Activity</h2>
          <div className="bg-muted/20 rounded-2xl overflow-hidden">
            {recentActivity.map((activity, index) => (
              <Link key={index} href={activity.href} className="group block">
                <div className="flex items-center gap-3 p-4 border-b border-muted/50 last:border-b-0 hover:bg-muted/30 hover:scale-[1.01] transition-all duration-200">
                  <div className="flex-shrink-0">
                    {activity.type === "alert" ? (
                      <AlertCircle className="h-5 w-5 text-destructive group-hover:scale-110 transition-transform duration-300" />
                    ) : activity.type === "completed" ? (
                      <CheckSquare className="h-5 w-5 text-chart-3 group-hover:scale-110 transition-transform duration-300" />
                    ) : (
                      <TrendingUp className="h-5 w-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-balance group-hover:text-primary transition-colors">{activity.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs rounded-full px-3 py-1">
                        {activity.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold mb-3 text-balance">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/meal-planning" className="group">
              <div className="bg-muted/20 rounded-2xl p-4 text-center hover:bg-muted/30 hover:scale-[1.02] transition-all duration-200">
                <Calendar className="h-8 w-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                <p className="font-medium text-sm group-hover:text-primary transition-colors">Plan Meals</p>
              </div>
            </Link>
            <Link href="/health" className="group">
              <div className="bg-muted/20 rounded-2xl p-4 text-center hover:bg-muted/30 hover:scale-[1.02] transition-all duration-200">
                <Heart className="h-8 w-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                <p className="font-medium text-sm group-hover:text-primary transition-colors">Log Health</p>
              </div>
            </Link>
            <Link href="/wardrobe" className="group">
              <div className="bg-muted/20 rounded-2xl p-4 text-center hover:bg-muted/30 hover:scale-[1.02] transition-all duration-200">
                <Shirt className="h-8 w-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                <p className="font-medium text-sm group-hover:text-primary transition-colors">Check Wardrobe</p>
              </div>
            </Link>
            <Link href="/recipes" className="group">
              <div className="bg-muted/20 rounded-2xl p-4 text-center hover:bg-muted/30 hover:scale-[1.02] transition-all duration-200">
                <ChefHat className="h-8 w-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                <p className="font-medium text-sm group-hover:text-primary transition-colors">Browse Recipes</p>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <BottomNavigation />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
