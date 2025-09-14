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
  VolumeX
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ResponsiveModal } from "@/components/ui/responsive-modal"
import type { Recipe } from "./recipe-manager"

interface CookingModeProps {
  recipe: Recipe
  open: boolean
  onClose: () => void
  onComplete: () => void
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

export function CookingMode({ recipe, open, onClose, onComplete }: CookingModeProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set())
  const [cookingSteps, setCookingSteps] = useState<CookingStep[]>([])
  const [activeTimer, setActiveTimer] = useState<CookingTimer | null>(null)
  const [showIngredients, setShowIngredients] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)

  // Initialize cooking steps from recipe instructions
  useEffect(() => {
    if (recipe && open) {
      const steps = recipe.instructions.map((instruction, index) => {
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
      setCurrentStep(0)
      setCheckedIngredients(new Set())
      setShowIngredients(true)
    }
  }, [recipe, open])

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
              const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmsfBjuOzvHBayUA'); audio.play().catch(() => {})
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
      // Recipe completed
      onComplete()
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

  if (!open) return null

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onClose}
      title="Cooking Mode"
      description={recipe.name}
      contentClassName="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
    >
      <div className="flex-1 flex flex-col min-h-0">
        {/* Header with progress */}
        <div className="mb-6 pb-4 border-b border-border/50">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-bold text-xl">{recipe.name}</h2>
              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {recipe.prepTime + recipe.cookTime} min total
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {recipe.servings} servings
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="rounded-xl"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Step {currentStep + 1} of {cookingSteps.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Active Timer */}
        {activeTimer && (
          <div className="mb-6 bg-primary/10 rounded-2xl p-4">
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

        {/* Ingredients Checklist */}
        {showIngredients && (
          <div className="mb-6 bg-muted/10 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Ingredients Checklist</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowIngredients(false)}
                className="rounded-xl"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto">
              {recipe.ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  onClick={() => toggleIngredientCheck(index)}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                    checkedIngredients.has(index)
                      ? 'bg-green-50 dark:bg-green-950/20'
                      : 'hover:bg-muted/30'
                  }`}
                >
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    checkedIngredients.has(index)
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-muted-foreground'
                  }`}>
                    {checkedIngredients.has(index) && <Check className="h-3 w-3" />}
                  </div>
                  <span className={`text-sm ${checkedIngredients.has(index) ? 'line-through text-muted-foreground' : ''}`}>
                    {ingredient.amount} {ingredient.unit} {ingredient.name}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 text-sm text-muted-foreground">
              {checkedIngredients.size} of {recipe.ingredients.length} ingredients ready
            </div>
          </div>
        )}

        {!showIngredients && (
          <Button
            variant="outline"
            onClick={() => setShowIngredients(true)}
            className="mb-4 rounded-xl self-start"
          >
            Show Ingredients ({checkedIngredients.size}/{recipe.ingredients.length})
          </Button>
        )}

        {/* Current Step */}
        <div className="flex-1 min-h-0">
          {cookingSteps.length > 0 && (
            <div className="bg-muted/10 rounded-2xl p-6 h-full flex flex-col">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                  cookingSteps[currentStep]?.isCompleted ? 'bg-green-500' : 'bg-primary'
                }`}>
                  {cookingSteps[currentStep]?.isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    currentStep + 1
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {cookingSteps[currentStep]?.temperature && (
                      <Badge variant="outline" className="rounded-full px-3 py-1">
                        🌡️ {cookingSteps[currentStep].temperature}
                      </Badge>
                    )}
                    {cookingSteps[currentStep]?.duration && (
                      <Badge variant="outline" className="rounded-full px-3 py-1">
                        ⏱️ {cookingSteps[currentStep].duration} min
                      </Badge>
                    )}
                  </div>
                  <p className="text-lg leading-relaxed">
                    {cookingSteps[currentStep]?.instruction}
                  </p>
                </div>
              </div>

              {/* Timer Controls */}
              {cookingSteps[currentStep]?.duration && !activeTimer && (
                <div className="mb-4">
                  <Button
                    onClick={() => startTimer(cookingSteps[currentStep].duration!, `Step ${currentStep + 1}`)}
                    className="rounded-2xl"
                    variant="outline"
                  >
                    <Timer className="h-4 w-4 mr-2" />
                    Start {cookingSteps[currentStep].duration} min timer
                  </Button>
                </div>
              )}

              {/* Warning for incomplete ingredients */}
              {checkedIngredients.size < recipe.ingredients.length && (
                <div className="mb-4 flex items-center gap-2 text-sm text-orange-600 bg-orange-50 dark:bg-orange-950/20 p-3 rounded-xl">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>You have {recipe.ingredients.length - checkedIngredients.size} ingredients not checked off</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
          <Button
            variant="outline"
            onClick={previousStep}
            disabled={currentStep === 0}
            className="rounded-2xl"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          <div className="flex items-center gap-2">
            {currentStep < cookingSteps.length - 1 ? (
              <Button
                onClick={nextStep}
                className="rounded-2xl px-6"
              >
                Next Step
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={completeStep}
                className="rounded-2xl px-6 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Complete Recipe
              </Button>
            )}
          </div>

          <Button
            variant="ghost"
            onClick={completeStep}
            disabled={cookingSteps[currentStep]?.isCompleted}
            className="rounded-2xl"
          >
            <Check className="h-4 w-4 mr-2" />
            Mark Done
          </Button>
        </div>
      </div>
    </ResponsiveModal>
  )
}