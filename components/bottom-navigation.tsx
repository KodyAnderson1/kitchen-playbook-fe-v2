"use client"
import { Home, ChefHat, CheckSquare, Heart, Shirt, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navigationItems = [
  { id: "dashboard", label: "Home", icon: Home, href: "/" },
  { id: "kitchen", label: "Kitchen", icon: ChefHat, href: "/kitchen" },
  { id: "recipes", label: "Recipes", icon: BookOpen, href: "/recipes" },
  { id: "meals", label: "Meals", icon: CheckSquare, href: "/meal-planning" },
  { id: "tasks", label: "Tasks", icon: Shirt, href: "/tasks" },
  { id: "health", label: "Health", icon: Heart, href: "/health" },
]

interface BottomNavigationProps {
  activeTab?: string
}

export function BottomNavigation({ activeTab }: BottomNavigationProps) {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab ? activeTab === item.id : pathname === item.href

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-lg transition-colors min-w-0 flex-1",
                "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                isActive
                  ? "text-primary-foreground bg-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
              aria-label={item.label}
            >
              <Icon className="h-5 w-5 mb-1" />
              <span className="text-xs font-medium truncate">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
