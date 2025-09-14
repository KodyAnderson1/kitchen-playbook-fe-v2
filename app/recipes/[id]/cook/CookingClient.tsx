"use client"

import { useState, useEffect } from "react"
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
  AlertCircle,
  CheckCircle2,
  Timer,
  Volume2,
  VolumeX,
  ArrowLeft
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Header } from "@/components/header"
import { useRouter } from "next/navigation"
import type { Recipe } from "@/components/recipes/recipe-manager"

interface CookingClientProps {
  recipeId: string
}

interface CookingStep {
  instruction: string
  duration?: number // in minutes
  temperature?: string
  isCompleted: boolean
}

interface CookingTimer {
  duration: number // in seconds
  remaining: number
  isRunning: boolean
  label: string
}

// Mock function to get recipe by ID - you can replace this with your actual data fetching
const getRecipeById = (id: string): Recipe | null => {
  const sampleRecipes: Recipe[] = [
    {
      id: "1",
      name: "Mediterranean Quinoa Bowl",
      type: "lunch",
      prepTime: 15,
      cookTime: 20,
      servings: 2,
      difficulty: "easy",
      ingredients: [
        { name: "Quinoa", amount: "1", unit: "cup", category: "grains" },
        { name: "Cucumber", amount: "1", unit: "medium", category: "vegetables" },
        { name: "Cherry tomatoes", amount: "1", unit: "cup", category: "vegetables" },
        { name: "Feta cheese", amount: "100", unit: "g", category: "dairy" },
        { name: "Kalamata olives", amount: "1/4", unit: "cup", category: "pantry" },
        { name: "Olive oil", amount: "2", unit: "tbsp", category: "oils" },
        { name: "Lemon", amount: "1", unit: "medium", category: "fruits" },
      ],
      instructions: [
        "Cook quinoa according to package instructions for 15 minutes",
        "Dice cucumber and halve cherry tomatoes",
        "Crumble feta cheese",
        "Mix all ingredients in a bowl",
        "Drizzle with olive oil and lemon juice",
        "Season with salt and pepper to taste",
      ],
      nutrition: {
        calories: 380,
        protein: 15,
        carbs: 45,
        fat: 18,
        fiber: 8,
      },
      tags: ["healthy", "vegetarian", "mediterranean", "gluten-free"],
      rating: 4.5,
      timesCooked: 12,
      lastCooked: "2024-01-10",
      isFavorite: true,
      createdAt: "2024-01-01",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&crop=center",
    },
  ]
  return sampleRecipes.find(recipe => recipe.id === id) || null
}

export function CookingClient({ recipeId }: CookingClientProps) {
  const router = useRouter()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set())
  const [cookingSteps, setCookingSteps] = useState<CookingStep[]>([])
  const [activeTimer, setActiveTimer] = useState<CookingTimer | null>(null)
  const [showIngredients, setShowIngredients] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)

  // Load recipe
  useEffect(() => {
    const loadedRecipe = getRecipeById(recipeId)
    setRecipe(loadedRecipe)

    if (loadedRecipe) {
      // Initialize cooking steps from recipe instructions
      const steps = loadedRecipe.instructions.map((instruction) => {
        // Extract potential timing information from instruction text
        const timeMatch = instruction.match(/(\d+)\s*(minutes?|mins?|hours?|hrs?)/i)
        let duration = undefined
        if (timeMatch) {
          const value = parseInt(timeMatch[1])
          const unit = timeMatch[2].toLowerCase()
          duration = unit.includes('hour') || unit.includes('hr') ? value * 60 : value
        }

        // Extract temperature information
        const tempMatch = instruction.match(/(\d+)°?[CF]?/i)
        const temperature = tempMatch ? tempMatch[0] : undefined

        return {
          instruction,
          duration,
          temperature,
          isCompleted: false
        }
      })
      setCookingSteps(steps)
    }
  }, [recipeId])

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (activeTimer && activeTimer.isRunning && activeTimer.remaining > 0) {
      interval = setInterval(() => {
        setActiveTimer(prev => {
          if (!prev) return null
          const newRemaining = prev.remaining - 1

          if (newRemaining <= 0) {
            // Timer finished - play sound if enabled
            if (soundEnabled) {
              // Create audio notification
              const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmsfBjuOzvHBayUA')
              audio.play().catch(() => {})
            }
            return { ...prev, remaining: 0, isRunning: false }
          }

          return { ...prev, remaining: newRemaining }
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [activeTimer, soundEnabled])

  const toggleIngredientCheck = (index: number) => {
    const newChecked = new Set(checkedIngredients)
    if (newChecked.has(index)) {
      newChecked.delete(index)
    } else {
      newChecked.add(index)
    }
    setCheckedIngredients(newChecked)
  }

  const startTimer = (minutes: number, label: string) => {
    setActiveTimer({
      duration: minutes * 60,
      remaining: minutes * 60,
      isRunning: true,
      label
    })
  }

  const toggleTimer = () => {
    if (activeTimer) {
      setActiveTimer(prev => prev ? { ...prev, isRunning: !prev.isRunning } : null)
    }
  }

  const resetTimer = () => {
    if (activeTimer) {
      setActiveTimer(prev => prev ? { ...prev, remaining: prev.duration, isRunning: false } : null)
    }
  }

  const completeStep = () => {
    const newSteps = [...cookingSteps]
    newSteps[currentStep].isCompleted = true
    setCookingSteps(newSteps)

    if (currentStep < cookingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Recipe completed - navigate back with success
      router.push(`/recipes/${recipeId}?cooked=true`)
    }
  }

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const nextStep = () => {
    if (currentStep < cookingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progress = ((currentStep + 1) / cookingSteps.length) * 100

  if (!recipe) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🍽️</span>
          </div>
          <p className="text-muted-foreground">Recipe not found.</p>
          <Button onClick={() => router.back()} className="mt-4 rounded-2xl">
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Cooking Mode"
        showBack
        rightElement={
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="rounded-xl"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </Button>
        }
      />

      <main className="p-4 max-w-md mx-auto space-y-4">
        {/* Progress Bar - Simplified */}
        <div className="bg-muted/10 rounded-2xl p-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="font-medium">Step {currentStep + 1} of {cookingSteps.length}</span>
            <span className="text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Active Timer */}
        {activeTimer && (
          <div className="bg-primary/10 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                  <Timer className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-lg">
                    {formatTime(activeTimer.remaining)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {activeTimer.label}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleTimer}
                  className="rounded-xl"
                >
                  {activeTimer.isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetTimer}
                  className="rounded-xl"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </div>
            {activeTimer.remaining === 0 && (
              <div className="mt-2 text-sm font-medium text-green-600 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" />
                Timer finished!
              </div>
            )}
          </div>
        )}

        {/* Ingredients Toggle */}
        <Button
          variant={showIngredients ? "secondary" : "outline"}
          onClick={() => setShowIngredients(!showIngredients)}
          className="w-full rounded-2xl justify-between"
        >
          <span>Ingredients ({checkedIngredients.size}/{recipe.ingredients.length})</span>
          <X className={`h-4 w-4 transition-transform ${showIngredients ? 'rotate-45' : 'rotate-0'}`} />
        </Button>

        {/* Ingredients Checklist - Compact */}
        {showIngredients && (
          <div className="bg-muted/10 rounded-2xl p-4">
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {recipe.ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  onClick={() => toggleIngredientCheck(index)}
                  className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 ${
                    checkedIngredients.has(index)
                      ? 'bg-green-50 dark:bg-green-950/20'
                      : 'hover:bg-muted/30'
                  }`}
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                    checkedIngredients.has(index)
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-muted-foreground'
                  }`}>
                    {checkedIngredients.has(index) && <Check className="h-2.5 w-2.5" />}
                  </div>
                  <span className={`text-sm ${checkedIngredients.has(index) ? 'line-through text-muted-foreground' : ''}`}>
                    {ingredient.amount} {ingredient.unit} {ingredient.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Current Step - Main Focus */}
        {cookingSteps.length > 0 && (
          <div className="bg-primary/5 rounded-2xl p-5">
            <div className="flex items-start gap-3 mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                cookingSteps[currentStep]?.isCompleted ? 'bg-green-500' : 'bg-primary'
              }`}>
                {cookingSteps[currentStep]?.isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  currentStep + 1
                )}
              </div>
              <div className="flex-1">
                {/* Badges - Only show if present */}
                {(cookingSteps[currentStep]?.temperature || cookingSteps[currentStep]?.duration) && (
                  <div className="flex items-center gap-2 mb-3">
                    {cookingSteps[currentStep]?.temperature && (
                      <Badge variant="secondary" className="rounded-full px-2 py-1 text-xs">
                        🌡️ {cookingSteps[currentStep].temperature}
                      </Badge>
                    )}
                    {cookingSteps[currentStep]?.duration && (
                      <Badge variant="secondary" className="rounded-full px-2 py-1 text-xs">
                        ⏱️ {cookingSteps[currentStep].duration}m
                      </Badge>
                    )}
                  </div>
                )}

                {/* Instruction - Larger, more readable */}
                <p className="text-base leading-relaxed font-medium">
                  {cookingSteps[currentStep]?.instruction}
                </p>
              </div>
            </div>

            {/* Timer Controls - More prominent */}
            {cookingSteps[currentStep]?.duration && !activeTimer && (
              <Button
                onClick={() => startTimer(cookingSteps[currentStep].duration!, `Step ${currentStep + 1}`)}
                className="w-full rounded-2xl mb-3"
                variant="outline"
              >
                <Timer className="h-4 w-4 mr-2" />
                Start {cookingSteps[currentStep].duration} min timer
              </Button>
            )}

            {/* Ingredient Warning - Compact */}
            {checkedIngredients.size < recipe.ingredients.length && (
              <div className="flex items-center gap-2 text-xs text-orange-600 bg-orange-50 dark:bg-orange-950/20 p-2 rounded-lg">
                <AlertCircle className="h-3 w-3 flex-shrink-0" />
                <span>{recipe.ingredients.length - checkedIngredients.size} ingredients not checked</span>
              </div>
            )}
          </div>
        )}

        {/* Navigation - Simplified Mobile Layout */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          {/* Left Column - Previous/Mark Done */}
          <div className="flex flex-col gap-2">
            {currentStep > 0 && (
              <Button
                variant="outline"
                onClick={previousStep}
                className="rounded-2xl text-sm"
                size="sm"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
            )}
            {!cookingSteps[currentStep]?.isCompleted && (
              <Button
                variant="ghost"
                onClick={completeStep}
                className="rounded-2xl text-sm"
                size="sm"
              >
                <Check className="h-4 w-4 mr-1" />
                Mark Done
              </Button>
            )}
          </div>

          {/* Right Column - Next/Complete */}
          <div>
            {currentStep < cookingSteps.length - 1 ? (
              <Button
                onClick={nextStep}
                className="rounded-2xl w-full"
              >
                Next Step
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={completeStep}
                className="rounded-2xl w-full bg-green-600 hover:bg-green-700"
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Complete
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}