"use client"

import { Menu, Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface HeaderProps {
  title: string
  onMenuClick?: () => void
  showNotifications?: boolean
  notificationCount?: number
  showBack?: boolean
}

export function Header({ title, onMenuClick, showNotifications = true, notificationCount = 0 }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="flex items-center justify-between p-4 max-w-md mx-auto">
        <div className="flex items-center gap-3">
          { onMenuClick && (
            <Button variant="ghost" size="sm" onClick={ onMenuClick } className="p-2" aria-label="Open menu">
              <Menu className="h-5 w-5"/>
            </Button>
          ) }
          <h1 className="text-lg font-semibold text-balance">{ title }</h1>
        </div>

        <div className="flex items-center gap-2">
          { showNotifications && (
            <Button variant="ghost" size="sm" className="relative p-2" aria-label="Notifications">
              <Bell className="h-5 w-5"/>
              { notificationCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  { notificationCount > 9 ? "9+" : notificationCount }
                </Badge>
              ) }
            </Button>
          ) }

          <Button variant="ghost" size="sm" className="p-2" aria-label="User profile">
            <User className="h-5 w-5"/>
          </Button>
        </div>
      </div>
    </header>
  )
}
