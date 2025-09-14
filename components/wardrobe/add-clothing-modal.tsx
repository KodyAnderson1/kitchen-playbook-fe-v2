"use client"

import type React from "react"

import { useState } from "react"
import { ResponsiveModal } from "@/components/ui/responsive-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import type { ClothingItem } from "./wardrobe-inventory"

interface AddClothingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddItem: (item: Omit<ClothingItem, "id" | "wearCount" | "lastWorn">) => void
  categories: string[]
}

const subcategories = {
  Tops: ["T-Shirt", "Dress Shirt", "Blouse", "Tank Top", "Sweater", "Hoodie"],
  Bottoms: ["Jeans", "Trousers", "Shorts", "Skirt", "Leggings"],
  Dresses: ["Casual Dress", "Formal Dress", "Cocktail Dress", "Maxi Dress"],
  Outerwear: ["Jacket", "Coat", "Blazer", "Cardigan", "Vest"],
  Shoes: ["Sneakers", "Dress Shoes", "Boots", "Sandals", "Heels"],
  Accessories: ["Belt", "Scarf", "Hat", "Bag", "Jewelry"],
}

const colors = [
  "Black",
  "White",
  "Gray",
  "Navy",
  "Brown",
  "Red",
  "Blue",
  "Green",
  "Yellow",
  "Pink",
  "Purple",
  "Orange",
  "Beige",
  "Floral",
  "Striped",
  "Plaid",
]
const sizes = ["XS", "S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "36", "38", "40", "42"]
const materials = ["Cotton", "Polyester", "Wool", "Silk", "Linen", "Denim", "Leather", "Cashmere", "Blend"]
const seasons = ["Spring", "Summer", "Fall", "Winter"]
const occasions = ["Work", "Casual", "Formal", "Weekend", "Date", "Exercise", "Travel"]
const locations = ["Main Closet", "Seasonal Storage", "Dresser", "Wardrobe", "Laundry"]
const conditions = ["excellent", "good", "fair", "poor"]

export function AddClothingModal({ open, onOpenChange, onAddItem, categories }: AddClothingModalProps) {
  const [formData, setFormData] = useState<Omit<ClothingItem, "id" | "wearCount" | "lastWorn">>({
    name: "",
    category: "Tops",
    subcategory: "T-Shirt",
    color: "Black",
    brand: "",
    size: "M",
    season: [],
    occasion: [],
    material: "Cotton",
    purchaseDate: "",
    cost: undefined,
    location: "Main Closet",
    condition: "excellent",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || formData.season.length === 0 || formData.occasion.length === 0) return

    onAddItem({
      ...formData,
      brand: formData.brand || undefined,
      purchaseDate: formData.purchaseDate || undefined,
      cost: formData.cost || undefined,
      notes: formData.notes || undefined,
    })

    // Reset form
    setFormData({
      name: "",
      category: "Tops",
      subcategory: "T-Shirt",
      color: "Black",
      brand: "",
      size: "M",
      season: [],
      occasion: [],
      material: "Cotton",
      purchaseDate: "",
      cost: undefined,
      location: "Main Closet",
      condition: "excellent",
      notes: "",
    })
  }

  const handleSeasonChange = (season: string, checked: boolean) => {
    if (checked) {
      setFormData({ ...formData, season: [...formData.season, season] })
    } else {
      setFormData({ ...formData, season: formData.season.filter((s) => s !== season) })
    }
  }

  const handleOccasionChange = (occasion: string, checked: boolean) => {
    if (checked) {
      setFormData({ ...formData, occasion: [...formData.occasion, occasion] })
    } else {
      setFormData({ ...formData, occasion: formData.occasion.filter((o) => o !== occasion) })
    }
  }

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title="Add Clothing Item"
      description="Add a new item to your wardrobe"
      contentClassName="max-h-[90vh] overflow-y-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Item Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Navy Blue Blazer"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    category: value,
                    subcategory: subcategories[value as keyof typeof subcategories][0],
                  })
                }
              >
                <SelectTrigger>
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

            <div className="space-y-2">
              <Label htmlFor="subcategory">Type</Label>
              <Select
                value={formData.subcategory}
                onValueChange={(value) => setFormData({ ...formData, subcategory: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {subcategories[formData.category as keyof typeof subcategories]?.map((sub) => (
                    <SelectItem key={sub} value={sub}>
                      {sub}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="color">Color</Label>
              <Select value={formData.color} onValueChange={(value) => setFormData({ ...formData, color: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {colors.map((color) => (
                    <SelectItem key={color} value={color}>
                      {color}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="size">Size</Label>
              <Select value={formData.size} onValueChange={(value) => setFormData({ ...formData, size: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="brand">Brand (Optional)</Label>
              <Input
                id="brand"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                placeholder="e.g., Nike"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="material">Material</Label>
              <Select
                value={formData.material}
                onValueChange={(value) => setFormData({ ...formData, material: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {materials.map((material) => (
                    <SelectItem key={material} value={material}>
                      {material}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Seasons *</Label>
            <div className="grid grid-cols-2 gap-2">
              {seasons.map((season) => (
                <div key={season} className="flex items-center space-x-2">
                  <Checkbox
                    id={season}
                    checked={formData.season.includes(season)}
                    onCheckedChange={(checked) => handleSeasonChange(season, checked as boolean)}
                  />
                  <Label htmlFor={season} className="text-sm">
                    {season}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Occasions *</Label>
            <div className="grid grid-cols-2 gap-2">
              {occasions.map((occasion) => (
                <div key={occasion} className="flex items-center space-x-2">
                  <Checkbox
                    id={occasion}
                    checked={formData.occasion.includes(occasion)}
                    onCheckedChange={(checked) => handleOccasionChange(occasion, checked as boolean)}
                  />
                  <Label htmlFor={occasion} className="text-sm">
                    {occasion}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Select
                value={formData.location}
                onValueChange={(value) => setFormData({ ...formData, location: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="condition">Condition</Label>
              <Select
                value={formData.condition}
                onValueChange={(value: any) => setFormData({ ...formData, condition: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {conditions.map((condition) => (
                    <SelectItem key={condition} value={condition}>
                      {condition.charAt(0).toUpperCase() + condition.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="purchaseDate">Purchase Date (Optional)</Label>
              <Input
                id="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cost">Cost (Optional)</Label>
              <Input
                id="cost"
                type="number"
                min="0"
                step="0.01"
                value={formData.cost || ""}
                onChange={(e) => setFormData({ ...formData, cost: Number.parseFloat(e.target.value) || undefined })}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional notes..."
              rows={3}
            />
          </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancel
          </Button>
          <Button
            type="submit"
            className="flex-1"
            disabled={!formData.name || formData.season.length === 0 || formData.occasion.length === 0}
          >
            Add Item
          </Button>
        </div>
      </form>
    </ResponsiveModal>
  )
}
