"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FloatingActionButtonProps {
  onClick: () => void
  className?: string
}

export function FloatingActionButton({ onClick, className }: FloatingActionButtonProps) {
  return (
    <Button
      onClick={onClick}
      size="lg"
      className={cn(
        "fixed bottom-20 right-4 h-14 w-14 rounded-full shadow-lg z-40",
        "bg-primary hover:bg-primary/90 text-primary-foreground",
        "focus:ring-2 focus:ring-ring focus:ring-offset-2",
        className,
      )}
      aria-label="Quick add item"
    >
      <Plus className="h-6 w-6" />
    </Button>
  )
}
