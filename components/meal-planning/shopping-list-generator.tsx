"use client"

import { useState, useMemo } from "react"
import { ShoppingCart, Check, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

interface Meal {
  id: string
  name: string
  type: "breakfast" | "lunch" | "dinner" | "snack"
  date: string
  prepTime: number
  servings: number
  ingredients: string[]
  instructions?: string[]
  calories?: number
  tags: string[]
}

interface ShoppingListGeneratorProps {
  meals: Meal[]
}

interface ShoppingItem {
  name: string
  meals: string[]
  checked: boolean
}

export function ShoppingListGenerator({ meals }: ShoppingListGeneratorProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())
  const [customItems, setCustomItems] = useState<string[]>([])
  const [newCustomItem, setNewCustomItem] = useState("")

  const shoppingList = useMemo(() => {
    const ingredientMap = new Map<string, string[]>()

    meals.forEach((meal) => {
      meal.ingredients.forEach((ingredient) => {
        const normalizedIngredient = ingredient.toLowerCase().trim()
        if (!ingredientMap.has(normalizedIngredient)) {
          ingredientMap.set(normalizedIngredient, [])
        }
        ingredientMap.get(normalizedIngredient)!.push(meal.name)
      })
    })

    return Array.from(ingredientMap.entries())
      .map(([ingredient, mealNames]) => ({
        name: ingredient,
        meals: [...new Set(mealNames)], // Remove duplicates
        checked: checkedItems.has(ingredient),
      }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [meals, checkedItems])

  const toggleItem = (itemName: string) => {
    const newCheckedItems = new Set(checkedItems)
    if (newCheckedItems.has(itemName)) {
      newCheckedItems.delete(itemName)
    } else {
      newCheckedItems.add(itemName)
    }
    setCheckedItems(newCheckedItems)
  }

  const addCustomItem = () => {
    if (newCustomItem.trim() && !customItems.includes(newCustomItem.trim())) {
      setCustomItems([...customItems, newCustomItem.trim()])
      setNewCustomItem("")
    }
  }

  const removeCustomItem = (item: string) => {
    setCustomItems(customItems.filter((i) => i !== item))
    const newCheckedItems = new Set(checkedItems)
    newCheckedItems.delete(item)
    setCheckedItems(newCheckedItems)
  }

  const checkedCount =
    shoppingList.filter((item) => item.checked).length + customItems.filter((item) => checkedItems.has(item)).length
  const totalCount = shoppingList.length + customItems.length

  if (meals.length === 0) {
    return (
      <div className="bg-muted/20 rounded-2xl p-8 text-center">
        <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="font-medium mb-2">No meals planned</h3>
        <p className="text-sm text-muted-foreground">Plan some meals first to generate your shopping list</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Progress Summary */}
      <div className="bg-muted/20 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold">Shopping List</h3>
          <Badge variant="secondary" className="rounded-full px-3 py-1">
            {checkedCount}/{totalCount} items
          </Badge>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div>
            <p className="font-medium">From {meals.length} planned meals</p>
            <p className="text-muted-foreground">
              {new Date(meals[0]?.date).toLocaleDateString()} -{" "}
              {new Date(meals[meals.length - 1]?.date).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Add Custom Item */}
      <div className="bg-muted/20 rounded-2xl p-4">
        <div className="flex gap-2">
          <Input
            placeholder="Add custom item..."
            value={newCustomItem}
            onChange={(e) => setNewCustomItem(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addCustomItem()}
          />
          <Button onClick={addCustomItem} size="sm" className="rounded-xl">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Shopping List Items */}
      <div className="bg-muted/20 rounded-2xl overflow-hidden">
        <div className="divide-y divide-muted/50">
          {/* Generated Items */}
          {shoppingList.map((item) => (
            <div key={item.name} className="flex items-start gap-3 p-4 hover:bg-muted/30 transition-colors">
              <Checkbox checked={item.checked} onCheckedChange={() => toggleItem(item.name)} className="mt-1" />
              <div className="flex-1 min-w-0">
                <p className={`font-medium capitalize ${item.checked ? "line-through text-muted-foreground" : ""}`}>
                  {item.name}
                </p>
                <p className="text-sm text-muted-foreground">For: {item.meals.join(", ")}</p>
              </div>
            </div>
          ))}

          {/* Custom Items */}
          {customItems.map((item) => (
            <div key={item} className="flex items-start gap-3 p-4 hover:bg-muted/30 transition-colors">
              <Checkbox checked={checkedItems.has(item)} onCheckedChange={() => toggleItem(item)} className="mt-1" />
              <div className="flex-1 min-w-0">
                <p className={`font-medium ${checkedItems.has(item) ? "line-through text-muted-foreground" : ""}`}>
                  {item}
                </p>
                <p className="text-sm text-muted-foreground">Custom item</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeCustomItem(item)}
                className="text-destructive hover:text-destructive rounded-xl hover:scale-110 transition-transform duration-300"
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      </div>

      {totalCount > 0 && (
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setCheckedItems(new Set())} className="flex-1 rounded-2xl">
            Clear All
          </Button>
          <Button
            onClick={() => setCheckedItems(new Set([...shoppingList.map((i) => i.name), ...customItems]))}
            className="flex-1 rounded-2xl"
          >
            <Check className="h-4 w-4 mr-2" />
            Check All
          </Button>
        </div>
      )}
    </div>
  )
}
