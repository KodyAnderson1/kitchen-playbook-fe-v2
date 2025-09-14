"use client"

import { useState } from "react"
import { Search, Filter, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ClothingGrid } from "./clothing-grid"
import { OutfitPlanner } from "./outfit-planner"
import { WardrobeStats } from "./wardrobe-stats"
import { AddClothingModal } from "./add-clothing-modal"

export interface ClothingItem {
  id: string
  name: string
  category: string
  subcategory: string
  color: string
  brand?: string
  size: string
  season: string[]
  occasion: string[]
  material: string
  purchaseDate?: string
  cost?: number
  lastWorn?: string
  wearCount: number
  location: string
  condition: "excellent" | "good" | "fair" | "poor"
  notes?: string
  imageUrl?: string
}

const mockClothingItems: ClothingItem[] = [
  {
    id: "1",
    name: "Navy Blue Blazer",
    category: "Outerwear",
    subcategory: "Blazer",
    color: "Navy",
    brand: "Hugo Boss",
    size: "M",
    season: ["Fall", "Winter", "Spring"],
    occasion: ["Work", "Formal"],
    material: "Wool",
    purchaseDate: "2023-09-15",
    cost: 299,
    lastWorn: "2024-01-10",
    wearCount: 12,
    location: "Main Closet",
    condition: "excellent",
  },
  {
    id: "2",
    name: "White Cotton Shirt",
    category: "Tops",
    subcategory: "Dress Shirt",
    color: "White",
    brand: "Uniqlo",
    size: "M",
    season: ["Spring", "Summer", "Fall", "Winter"],
    occasion: ["Work", "Casual", "Formal"],
    material: "Cotton",
    purchaseDate: "2023-06-20",
    cost: 39,
    lastWorn: "2024-01-12",
    wearCount: 25,
    location: "Main Closet",
    condition: "good",
  },
  {
    id: "3",
    name: "Dark Wash Jeans",
    category: "Bottoms",
    subcategory: "Jeans",
    color: "Dark Blue",
    brand: "Levi's",
    size: "32x32",
    season: ["Fall", "Winter", "Spring"],
    occasion: ["Casual", "Weekend"],
    material: "Denim",
    purchaseDate: "2023-08-10",
    cost: 89,
    lastWorn: "2024-01-14",
    wearCount: 18,
    location: "Main Closet",
    condition: "excellent",
  },
  {
    id: "4",
    name: "Summer Floral Dress",
    category: "Dresses",
    subcategory: "Casual Dress",
    color: "Floral",
    brand: "Zara",
    size: "S",
    season: ["Summer"],
    occasion: ["Casual", "Date"],
    material: "Cotton Blend",
    purchaseDate: "2023-05-15",
    cost: 59,
    lastWorn: "2023-08-20",
    wearCount: 8,
    location: "Seasonal Storage",
    condition: "good",
  },
]

const categories = ["All", "Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories"]
const seasons = ["All", "Spring", "Summer", "Fall", "Winter"]
const occasions = ["All", "Work", "Casual", "Formal", "Weekend", "Date", "Exercise"]

export function WardrobeInventory() {
  const [items, setItems] = useState<ClothingItem[]>(mockClothingItems)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedSeason, setSelectedSeason] = useState("All")
  const [selectedOccasion, setSelectedOccasion] = useState("All")
  const [showAddModal, setShowAddModal] = useState(false)

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.color.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    const matchesSeason = selectedSeason === "All" || item.season.includes(selectedSeason)
    const matchesOccasion = selectedOccasion === "All" || item.occasion.includes(selectedOccasion)

    return matchesSearch && matchesCategory && matchesSeason && matchesOccasion
  })

  const handleAddItem = (newItem: Omit<ClothingItem, "id" | "wearCount" | "lastWorn">) => {
    const item: ClothingItem = {
      ...newItem,
      id: Date.now().toString(),
      wearCount: 0,
    }
    setItems([...items, item])
    setShowAddModal(false)
  }

  const handleUpdateItem = (updatedItem: ClothingItem) => {
    setItems(items.map((item) => (item.id === updatedItem.id ? updatedItem : item)))
  }

  const handleDeleteItem = (itemId: string) => {
    setItems(items.filter((item) => item.id !== itemId))
  }

  const handleWearItem = (itemId: string) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            wearCount: item.wearCount + 1,
            lastWorn: new Date().toISOString().split("T")[0],
          }
        }
        return item
      }),
    )
  }

  return (
    <div className="space-y-6">
      <WardrobeStats items={items} />

      {/* Inventory Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Clothing Inventory</h2>

        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search clothing..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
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

            <Select value={selectedSeason} onValueChange={setSelectedSeason}>
              <SelectTrigger className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {seasons.map((season) => (
                  <SelectItem key={season} value={season}>
                    {season}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedOccasion} onValueChange={setSelectedOccasion}>
              <SelectTrigger className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {occasions.map((occasion) => (
                  <SelectItem key={occasion} value={occasion}>
                    {occasion}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""} found
            </p>
            <Button onClick={() => setShowAddModal(true)} size="sm" className="rounded-xl">
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </div>
        </div>

        <ClothingGrid
          items={filteredItems}
          onUpdateItem={handleUpdateItem}
          onDeleteItem={handleDeleteItem}
          onWearItem={handleWearItem}
        />
      </section>

      {/* Outfit Planner Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Outfit Planner</h2>
        <OutfitPlanner items={items} />
      </section>

      <AddClothingModal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        onAddItem={handleAddItem}
        categories={categories.filter((cat) => cat !== "All")}
      />
    </div>
  )
}
