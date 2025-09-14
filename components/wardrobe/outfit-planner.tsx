"use client"

import { useState } from "react"
import { Plus, Calendar, Shuffle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ClothingItem } from "./wardrobe-inventory"

interface OutfitPlannerProps {
  items: ClothingItem[]
}

interface Outfit {
  id: string
  name: string
  items: ClothingItem[]
  occasion: string
  season: string
  createdAt: string
}

const mockOutfits: Outfit[] = [
  {
    id: "1",
    name: "Business Casual",
    items: [],
    occasion: "Work",
    season: "Fall",
    createdAt: "2024-01-10",
  },
]

export function OutfitPlanner({ items }: OutfitPlannerProps) {
  const [outfits, setOutfits] = useState<Outfit[]>(mockOutfits)
  const [selectedOccasion, setSelectedOccasion] = useState("Work")
  const [selectedSeason, setSelectedSeason] = useState("Fall")

  const generateRandomOutfit = () => {
    const availableItems = items.filter(
      (item) => item.occasion.includes(selectedOccasion) && item.season.includes(selectedSeason),
    )

    const tops = availableItems.filter((item) => item.category === "Tops")
    const bottoms = availableItems.filter((item) => item.category === "Bottoms")
    const outerwear = availableItems.filter((item) => item.category === "Outerwear")

    const outfit: ClothingItem[] = []

    if (tops.length > 0) {
      outfit.push(tops[Math.floor(Math.random() * tops.length)])
    }

    if (bottoms.length > 0) {
      outfit.push(bottoms[Math.floor(Math.random() * bottoms.length)])
    }

    if (outerwear.length > 0 && Math.random() > 0.5) {
      outfit.push(outerwear[Math.floor(Math.random() * outerwear.length)])
    }

    return outfit
  }

  const handleGenerateOutfit = () => {
    const outfit = generateRandomOutfit()
    if (outfit.length > 0) {
      const newOutfit: Outfit = {
        id: Date.now().toString(),
        name: `${selectedOccasion} Outfit`,
        items: outfit,
        occasion: selectedOccasion,
        season: selectedSeason,
        createdAt: new Date().toISOString(),
      }
      setOutfits([newOutfit, ...outfits])
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-muted/20 rounded-2xl p-6">
        <h3 className="text-base font-semibold mb-4">Generate Outfit</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Occasion</label>
              <Select value={selectedOccasion} onValueChange={setSelectedOccasion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Work">Work</SelectItem>
                  <SelectItem value="Casual">Casual</SelectItem>
                  <SelectItem value="Formal">Formal</SelectItem>
                  <SelectItem value="Weekend">Weekend</SelectItem>
                  <SelectItem value="Date">Date</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Season</label>
              <Select value={selectedSeason} onValueChange={setSelectedSeason}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Spring">Spring</SelectItem>
                  <SelectItem value="Summer">Summer</SelectItem>
                  <SelectItem value="Fall">Fall</SelectItem>
                  <SelectItem value="Winter">Winter</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={handleGenerateOutfit} className="w-full rounded-2xl">
            <Shuffle className="h-4 w-4 mr-2" />
            Generate Random Outfit
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Saved Outfits</h3>
          <Button size="sm" variant="outline" className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Create Outfit
          </Button>
        </div>

        {outfits.length === 0 ? (
          <div className="bg-muted/20 rounded-2xl p-8 text-center">
            <div className="h-12 w-12 bg-muted/50 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="font-medium mb-2">No outfits created yet</h3>
            <p className="text-sm text-muted-foreground mb-4">Generate your first outfit or create one manually</p>
            <Button onClick={handleGenerateOutfit} className="rounded-2xl">
              <Shuffle className="h-4 w-4 mr-2" />
              Generate Outfit
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {outfits.map((outfit) => (
              <div key={outfit.id} className="group bg-muted/20 rounded-2xl p-4 hover:bg-muted/30 hover:scale-[1.01] transition-all duration-200">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium group-hover:text-primary transition-colors">{outfit.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs rounded-full px-3 py-1">
                        {outfit.occasion}
                      </Badge>
                      <Badge variant="outline" className="text-xs rounded-full px-3 py-1">
                        {outfit.season}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{new Date(outfit.createdAt).toLocaleDateString()}</p>
                </div>

                {outfit.items.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Items:</p>
                    <div className="space-y-1">
                      {outfit.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm">
                          <span>{item.name}</span>
                          <Badge variant="outline" className="text-xs rounded-full px-3 py-1">
                            {item.category}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No items selected</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
