"use client"

import { useState } from "react"
import { MoreVertical, Edit, Trash2, AlertTriangle, Calendar, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { EditItemModal } from "./edit-item-modal"

interface KitchenItem {
  id: string
  name: string
  category: string
  quantity: number
  unit: string
  expiryDate?: string
  location: string
  lowStockThreshold: number
  barcode?: string
  notes?: string
}

interface ItemCardProps {
  item: KitchenItem
  onUpdate: (item: KitchenItem) => void
  onDelete: (itemId: string) => void
  isLowStock: boolean
  isExpiringSoon: boolean
}

export function ItemCard({ item, onUpdate, onDelete, isLowStock, isExpiringSoon }: ItemCardProps) {
  const [showEditModal, setShowEditModal] = useState(false)

  const formatExpiryDate = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const diffTime = date.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return "Expired"
    if (diffDays === 0) return "Expires today"
    if (diffDays === 1) return "Expires tomorrow"
    return `Expires in ${diffDays} days`
  }

  return (
    <>
      <div className="group">
        <div className={`bg-muted/20 rounded-2xl p-5 hover:bg-muted/30 hover:scale-[1.01] transition-all duration-200 ${isLowStock || isExpiringSoon ? "ring-2 ring-destructive/30" : ""}`}>
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-semibold text-base group-hover:text-primary transition-colors">{item.name}</h3>
                {isLowStock && (
                  <div className="w-6 h-6 bg-destructive/20 rounded-md flex items-center justify-center">
                    <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
                  </div>
                )}
                {isExpiringSoon && (
                  <div className="w-6 h-6 bg-orange-500/20 rounded-md flex items-center justify-center">
                    <Calendar className="h-3.5 w-3.5 text-orange-600" />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary" className="text-xs px-3 py-1 rounded-full">
                  {item.category}
                </Badge>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <div className="w-5 h-5 bg-muted/30 rounded flex items-center justify-center">
                    <MapPin className="h-3 w-3" />
                  </div>
                  <span>{item.location}</span>
                </div>
              </div>

              <div className="space-y-2 bg-background/50 rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Quantity</span>
                  <span className="text-sm font-medium">{item.quantity} {item.unit}</span>
                </div>
                {item.expiryDate && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Expiry</span>
                    <span className={`text-sm font-medium ${isExpiringSoon ? "text-orange-600" : ""}`}>
                      {formatExpiryDate(item.expiryDate)}
                    </span>
                  </div>
                )}
                {isLowStock && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Stock Alert</span>
                    <span className="text-sm font-medium text-destructive">
                      Below {item.lowStockThreshold} {item.unit}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg hover:bg-muted/50">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl">
                <DropdownMenuItem onClick={() => setShowEditModal(true)} className="rounded-lg">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDelete(item.id)} className="text-destructive rounded-lg">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <EditItemModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        item={item}
        onUpdateItem={onUpdate}
        categories={["Dairy", "Fruits", "Vegetables", "Meat", "Bakery", "Condiments", "Snacks", "Beverages"]}
      />
    </>
  )
}
