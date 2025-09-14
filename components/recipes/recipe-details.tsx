"use client"

import { useState } from "react"
import { X, Heart, Clock, Users, ChefHat, Star, Edit, Trash2, ShoppingCart } from "lucide-react"
import { ResponsiveModal } from "@/components/ui/responsive-modal"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Recipe } from "./recipe-manager"
import { useRouter } from "next/navigation"

interface RecipeDetailsProps {
  recipe: Recipe
  onClose: () => void
  onUpdate: (recipe: Recipe) => void
  onDelete: (recipeId: string) => void
  onCook: (recipeId: string) => void
}

export function RecipeDetails({ recipe, onClose, onUpdate, onDelete, onCook }: RecipeDetailsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const router = useRouter()

  const handleToggleFavorite = () => {
    onUpdate({ ...recipe, isFavorite: !recipe.isFavorite })
  }

  const handleCook = () => {
    router.push(`/recipes/${recipe.id}/cook`)
  }

  const handleDelete = () => {
    onDelete(recipe.id)
    onClose()
  }

  const totalTime = recipe.prepTime + recipe.cookTime

  return (
    <ResponsiveModal
      open={true}
      onOpenChange={onClose}
      title={recipe.name}
      description="View recipe details, ingredients, and instructions"
      contentClassName="max-w-2xl max-h-[90vh] overflow-y-auto"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary" className="capitalize">
                  {recipe.type}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {recipe.difficulty}
                </Badge>
                {recipe.rating && (
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{recipe.rating}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleToggleFavorite}
                className={recipe.isFavorite ? "text-red-500" : ""}
              >
                <Heart className={`h-4 w-4 ${recipe.isFavorite ? "fill-current" : ""}`} />
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
        </div>
      </div>

      <div className="space-y-6">
          {/* Recipe Info */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-muted/20 rounded-2xl p-4 text-center">
              <Clock className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <div className="text-lg font-semibold">{totalTime}m</div>
              <div className="text-xs text-muted-foreground">Total Time</div>
            </div>
            <div className="bg-muted/20 rounded-2xl p-4 text-center">
              <Users className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <div className="text-lg font-semibold">{recipe.servings}</div>
              <div className="text-xs text-muted-foreground">Servings</div>
            </div>
            <div className="bg-muted/20 rounded-2xl p-4 text-center">
              <ChefHat className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <div className="text-lg font-semibold">{recipe.timesCooked}</div>
              <div className="text-xs text-muted-foreground">Times Cooked</div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {recipe.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Ingredients Section */}
          <div className="bg-muted/10 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Ingredients</h3>
              <Button variant="outline" size="sm" className="rounded-xl">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to List
              </Button>
            </div>
            <div className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <div key={index} className="group">
                  <div className="flex items-center justify-between p-3 bg-background/50 rounded-xl hover:bg-muted/30 transition-all duration-200">
                    <span className="font-medium text-sm">{ingredient.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {ingredient.amount} {ingredient.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions Section */}
          <div className="bg-muted/10 rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold">Instructions</h3>
            <div className="space-y-3">
              {recipe.instructions.map((instruction, index) => (
                <div key={index} className="group">
                  <div className="flex gap-3 p-2 rounded-xl hover:bg-muted/20 transition-all duration-200">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold group-hover:scale-110 transition-transform">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-relaxed">{instruction}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nutrition Section */}
          <div className="bg-muted/10 rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold">Nutrition Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/10 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-primary">{recipe.nutrition.calories}</div>
                <div className="text-xs text-muted-foreground mt-1">Calories</div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-1.5 rounded-lg hover:bg-muted/20 transition-colors">
                  <span className="text-xs font-medium">Protein</span>
                  <span className="text-xs font-semibold bg-muted/30 px-2 py-0.5 rounded-full">{recipe.nutrition.protein}g</span>
                </div>
                <div className="flex justify-between items-center p-1.5 rounded-lg hover:bg-muted/20 transition-colors">
                  <span className="text-xs font-medium">Carbs</span>
                  <span className="text-xs font-semibold bg-muted/30 px-2 py-0.5 rounded-full">{recipe.nutrition.carbs}g</span>
                </div>
                <div className="flex justify-between items-center p-1.5 rounded-lg hover:bg-muted/20 transition-colors">
                  <span className="text-xs font-medium">Fat</span>
                  <span className="text-xs font-semibold bg-muted/30 px-2 py-0.5 rounded-full">{recipe.nutrition.fat}g</span>
                </div>
                <div className="flex justify-between items-center p-1.5 rounded-lg hover:bg-muted/20 transition-colors">
                  <span className="text-xs font-medium">Fiber</span>
                  <span className="text-xs font-semibold bg-muted/30 px-2 py-0.5 rounded-full">{recipe.nutrition.fiber}g</span>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {recipe.notes && (
            <div className="bg-muted/20 rounded-2xl p-6">
              <h4 className="text-sm font-semibold mb-2">Chef's Notes</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{recipe.notes}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button onClick={handleCook} className="flex-1">
              <ChefHat className="h-4 w-4 mr-2" />
              Cook This Recipe
            </Button>
            <Button variant="outline" size="icon">
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowDeleteConfirm(true)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Delete Confirmation */}
          {showDeleteConfirm && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-6">
              <p className="text-sm mb-4">
                Are you sure you want to delete this recipe? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <Button variant="destructive" size="sm" onClick={handleDelete} className="rounded-xl">
                  Delete Recipe
                </Button>
                <Button variant="outline" size="sm" onClick={() => setShowDeleteConfirm(false)} className="rounded-xl">
                  Cancel
                </Button>
              </div>
            </div>
          )}
      </div>
    </ResponsiveModal>
  )
}
