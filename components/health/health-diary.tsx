"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HealthStats } from "./health-stats"
import { SleepTracker } from "./sleep-tracker"
import { FoodTracker } from "./food-tracker"
import { HealthMetrics } from "./health-metrics"
import { AddHealthEntryModal } from "./add-health-entry-modal"

export interface SleepEntry {
  id: string
  date: string
  bedtime: string
  wakeTime: string
  duration: number // in hours
  quality: 1 | 2 | 3 | 4 | 5
  notes?: string
}

export interface FoodEntry {
  id: string
  date: string
  time: string
  meal: "breakfast" | "lunch" | "dinner" | "snack"
  food: string
  calories?: number
  notes?: string
}

export interface HealthMetric {
  id: string
  date: string
  type: "weight" | "blood_pressure" | "heart_rate" | "temperature" | "mood"
  value: string
  unit?: string
  notes?: string
}

const mockSleepEntries: SleepEntry[] = [
  {
    id: "1",
    date: "2024-01-14",
    bedtime: "23:00",
    wakeTime: "07:30",
    duration: 8.5,
    quality: 4,
    notes: "Felt well rested",
  },
  {
    id: "2",
    date: "2024-01-13",
    bedtime: "23:30",
    wakeTime: "07:00",
    duration: 7.5,
    quality: 3,
  },
  {
    id: "3",
    date: "2024-01-12",
    bedtime: "22:45",
    wakeTime: "06:45",
    duration: 8,
    quality: 5,
    notes: "Perfect sleep",
  },
]

const mockFoodEntries: FoodEntry[] = [
  {
    id: "1",
    date: "2024-01-14",
    time: "08:00",
    meal: "breakfast",
    food: "Oatmeal with berries",
    calories: 320,
  },
  {
    id: "2",
    date: "2024-01-14",
    time: "12:30",
    meal: "lunch",
    food: "Grilled chicken salad",
    calories: 450,
  },
  {
    id: "3",
    date: "2024-01-14",
    time: "19:00",
    meal: "dinner",
    food: "Salmon with vegetables",
    calories: 520,
  },
]

const mockHealthMetrics: HealthMetric[] = [
  {
    id: "1",
    date: "2024-01-14",
    type: "weight",
    value: "70.5",
    unit: "kg",
  },
  {
    id: "2",
    date: "2024-01-14",
    type: "blood_pressure",
    value: "120/80",
    unit: "mmHg",
  },
  {
    id: "3",
    date: "2024-01-13",
    type: "mood",
    value: "4",
    notes: "Feeling good today",
  },
]

export function HealthDiary() {
  const [sleepEntries, setSleepEntries] = useState<SleepEntry[]>(mockSleepEntries)
  const [foodEntries, setFoodEntries] = useState<FoodEntry[]>(mockFoodEntries)
  const [healthMetrics, setHealthMetrics] = useState<HealthMetric[]>(mockHealthMetrics)
  const [showAddModal, setShowAddModal] = useState(false)

  const handleAddSleepEntry = (entry: Omit<SleepEntry, "id">) => {
    const newEntry: SleepEntry = {
      ...entry,
      id: Date.now().toString(),
    }
    setSleepEntries([newEntry, ...sleepEntries])
  }

  const handleAddFoodEntry = (entry: Omit<FoodEntry, "id">) => {
    const newEntry: FoodEntry = {
      ...entry,
      id: Date.now().toString(),
    }
    setFoodEntries([newEntry, ...foodEntries])
  }

  const handleAddHealthMetric = (entry: Omit<HealthMetric, "id">) => {
    const newEntry: HealthMetric = {
      ...entry,
      id: Date.now().toString(),
    }
    setHealthMetrics([newEntry, ...healthMetrics])
  }

  const handleDeleteSleepEntry = (id: string) => {
    setSleepEntries(sleepEntries.filter((entry) => entry.id !== id))
  }

  const handleDeleteFoodEntry = (id: string) => {
    setFoodEntries(foodEntries.filter((entry) => entry.id !== id))
  }

  const handleDeleteHealthMetric = (id: string) => {
    setHealthMetrics(healthMetrics.filter((entry) => entry.id !== id))
  }

  return (
    <div className="space-y-6">
      <HealthStats sleepEntries={sleepEntries} foodEntries={foodEntries} healthMetrics={healthMetrics} />

      {/* Health Overview Section */}
      <div className="bg-muted/10 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Health Overview</h3>
          <Button onClick={() => setShowAddModal(true)} size="sm" className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Add Entry
          </Button>
        </div>

        <HealthMetrics
          metrics={healthMetrics}
          onDeleteMetric={handleDeleteHealthMetric}
          onAddMetric={handleAddHealthMetric}
        />
      </div>

      {/* Sleep Tracking Section */}
      <div className="bg-muted/10 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Sleep Tracking</h3>
          <Button onClick={() => setShowAddModal(true)} size="sm" className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Log Sleep
          </Button>
        </div>

        <SleepTracker
          entries={sleepEntries}
          onDeleteEntry={handleDeleteSleepEntry}
          onAddEntry={handleAddSleepEntry}
        />
      </div>

      {/* Food Tracking Section */}
      <div className="bg-muted/10 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Food Tracking</h3>
          <Button onClick={() => setShowAddModal(true)} size="sm" className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Log Food
          </Button>
        </div>

        <FoodTracker entries={foodEntries} onDeleteEntry={handleDeleteFoodEntry} onAddEntry={handleAddFoodEntry} />
      </div>

      <AddHealthEntryModal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        onAddSleepEntry={handleAddSleepEntry}
        onAddFoodEntry={handleAddFoodEntry}
        onAddHealthMetric={handleAddHealthMetric}
      />
    </div>
  )
}
