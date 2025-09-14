"use client"

import { useState } from "react"
import { MoreVertical, Calendar, TrendingUp, MapPin, DollarSign, Shirt } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { EditClothingModal } from "./edit-clothing-modal"
import type { ClothingItem } from "./wardrobe-inventory"

interface ClothingGridProps {
  items: ClothingItem[]
  onUpdateItem: (item: ClothingItem) => void
  onDeleteItem: (itemId: string) => void
  onWearItem: (itemId: string) => void
}

export function ClothingGrid({ items, onUpdateItem, onDeleteItem, onWearItem }: ClothingGridProps) {
  const [editingItem, setEditingItem] = useState<ClothingItem | null>(null)

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "excellent":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "good":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "fair":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "poor":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const formatLastWorn = (dateString?: string) => {
    if (!dateString) return "Never worn"
    const date = new Date(dateString)
    const today = new Date()
    const diffTime = today.getTime() - date.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return "Worn today"
    if (diffDays === 1) return "Worn yesterday"
    if (diffDays < 7) return `Worn ${diffDays} days ago`
    if (diffDays < 30) return `Worn ${Math.ceil(diffDays / 7)} weeks ago`
    return `Worn ${Math.ceil(diffDays / 30)} months ago`
  }

  if (items.length === 0) {
    return (
      <div className="bg-muted/20 rounded-2xl p-8 text-center">
        <div className="h-12 w-12 bg-muted/50 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Shirt className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="font-medium mb-2">No clothing items found</h3>
        <p className="text-sm text-muted-foreground">Try adjusting your filters or add your first clothing item</p>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="group bg-muted/20 rounded-2xl p-4 hover:bg-muted/30 hover:scale-[1.01] transition-all duration-200">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-medium text-balance group-hover:text-primary transition-colors">{item.name}</h3>
                  <Badge className={`${getConditionColor(item.condition)} text-xs rounded-full px-3 py-1`}>{item.condition}</Badge>
                </div>

                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <Badge variant="secondary" className="text-xs rounded-full px-3 py-1">
                    {item.category}
                  </Badge>
                  <Badge variant="outline" className="text-xs rounded-full px-3 py-1">
                    {item.color}
                  </Badge>
                  <Badge variant="outline" className="text-xs rounded-full px-3 py-1">
                    Size {item.size}
                  </Badge>
                </div>

                <div className="space-y-1 text-sm">
                  {item.brand && (
                    <p>
                      <span className="font-medium">Brand:</span> {item.brand}
                    </p>
                  )}
                  <p>
                    <span className="font-medium">Material:</span> {item.material}
                  </p>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {item.wearCount} wears
                    </div>
                    {item.cost && (
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />${item.cost}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {formatLastWorn(item.lastWorn)}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mt-2">
                  {item.season.map((season) => (
                    <Badge key={season} variant="outline" className="text-xs rounded-full px-3 py-1">
                      {season}
                    </Badge>
                  ))}
                  {item.occasion.map((occasion) => (
                    <Badge key={occasion} variant="outline" className="text-xs rounded-full px-3 py-1">
                      {occasion}
                    </Badge>
                  ))}
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onWearItem(item.id)}>Mark as Worn</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setEditingItem(item)}>Edit</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDeleteItem(item.id)} className="text-destructive">
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        ))}
      </div>

      {editingItem && (
        <EditClothingModal
          open={!!editingItem}
          onOpenChange={(open) => !open && setEditingItem(null)}
          item={editingItem}
          onUpdateItem={onUpdateItem}
          categories={["Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories"]}
        />
      )}
    </>
  )
}
