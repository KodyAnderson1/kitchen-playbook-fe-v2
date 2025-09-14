"use client"

import { useState } from "react"
import { Search, Filter, Plus, Package, AlertTriangle, Calendar, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AddItemModal } from "./add-item-modal"
import { ItemCard } from "./item-card"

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

const categories = ["All", "Dairy", "Fruits", "Vegetables", "Meat", "Bakery", "Condiments", "Snacks", "Beverages"]

export function KitchenInventory() {
  const [items, setItems] = useState<KitchenItem[]>(mockItems)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [showAddModal, setShowAddModal] = useState(false)

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const lowStockItems = items.filter((item) => item.quantity <= item.lowStockThreshold)
  const expiringItems = items.filter((item) => {
    if (!item.expiryDate) return false
    const expiryDate = new Date(item.expiryDate)
    const today = new Date()
    const threeDaysFromNow = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000)
    return expiryDate <= threeDaysFromNow
  })

  const handleAddItem = (newItem: Omit<KitchenItem, "id">) => {
    const item: KitchenItem = {
      ...newItem,
      id: Date.now().toString(),
    }
    setItems([...items, item])
    setShowAddModal(false)
  }

  const handleUpdateItem = (updatedItem: KitchenItem) => {
    setItems(items.map((item) => (item.id === updatedItem.id ? updatedItem : item)))
  }

  const handleDeleteItem = (itemId: string) => {
    setItems(items.filter((item) => item.id !== itemId))
  }

  return (
    <div className="space-y-6">
      {/* Alerts Section */}
      {(lowStockItems.length > 0 || expiringItems.length > 0) && (
        <section>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="alerts" className="border-none">
              <AccordionTrigger className="bg-muted/10 rounded-2xl px-5 py-4 hover:no-underline hover:bg-muted/20 transition-all duration-200 [&[data-state=open]]:rounded-b-none">
                <div className="flex items-center gap-3 w-full">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    <span className="font-semibold text-lg">Alerts</span>
                  </div>
                  <div className="flex items-center gap-2 ml-auto mr-4">
                    {lowStockItems.length > 0 && (
                      <Badge variant="destructive" className="text-xs px-2 py-1 rounded-full">
                        {lowStockItems.length} Low Stock
                      </Badge>
                    )}
                    {expiringItems.length > 0 && (
                      <Badge className="bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 text-xs px-2 py-1 rounded-full">
                        {expiringItems.length} Expiring
                      </Badge>
                    )}
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="bg-muted/10 rounded-b-2xl px-5 pb-5 pt-2">
                <div className="space-y-4">
                  {lowStockItems.length > 0 && (
                    <div className="bg-destructive/10 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-destructive/20 rounded-lg flex items-center justify-center">
                          <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
                        </div>
                        <h3 className="font-medium text-destructive text-sm">Low Stock Items ({lowStockItems.length})</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {lowStockItems.map((item) => (
                          <Badge key={item.id} variant="destructive" className="text-xs px-3 py-1 rounded-full hover:scale-105 transition-transform">
                            {item.name} ({item.quantity} {item.unit})
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {expiringItems.length > 0 && (
                    <div className="bg-orange-500/10 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 bg-orange-500/20 rounded-lg flex items-center justify-center">
                          <Calendar className="h-3.5 w-3.5 text-orange-600" />
                        </div>
                        <h3 className="font-medium text-orange-600 text-sm">Expiring Soon ({expiringItems.length})</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {expiringItems.map((item) => (
                          <Badge key={item.id} className="bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 text-xs px-3 py-1 rounded-full hover:scale-105 transition-transform">
                            {item.name} ({item.expiryDate})
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      )}

      {/* Search and Filter */}
      <section>
        <div className="flex gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-32">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""} found
          </p>
          <Button onClick={() => setShowAddModal(true)} size="sm" className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>
      </section>

      {/* Items Grid */}
      <section>
        {filteredItems.length === 0 ? (
          <div className="bg-muted/20 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-muted/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium mb-2">No items found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {searchQuery || selectedCategory !== "All"
                ? "Try adjusting your search or filter"
                : "Start by adding your first kitchen item"}
            </p>
            <Button onClick={() => setShowAddModal(true)} className="rounded-xl">
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onUpdate={handleUpdateItem}
                onDelete={handleDeleteItem}
                isLowStock={item.quantity <= item.lowStockThreshold}
                isExpiringSoon={
                  item.expiryDate ? new Date(item.expiryDate) <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) : false
                }
              />
            ))}
          </div>
        )}
      </section>

      <AddItemModal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        onAddItem={handleAddItem}
        categories={categories.filter((cat) => cat !== "All")}
      />
    </div>
  )
}
