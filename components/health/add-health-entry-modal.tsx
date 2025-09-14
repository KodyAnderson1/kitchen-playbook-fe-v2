"use client"

import { useState } from "react"
import { ResponsiveModal } from "@/components/ui/responsive-modal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AddSleepEntryModal } from "./add-sleep-entry-modal"
import { AddFoodEntryModal } from "./add-food-entry-modal"
import { AddHealthMetricModal } from "./add-health-metric-modal"
import type { SleepEntry, FoodEntry, HealthMetric } from "./health-diary"

interface AddHealthEntryModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddSleepEntry: (entry: Omit<SleepEntry, "id">) => void
  onAddFoodEntry: (entry: Omit<FoodEntry, "id">) => void
  onAddHealthMetric: (metric: Omit<HealthMetric, "id">) => void
}

export function AddHealthEntryModal({
  open,
  onOpenChange,
  onAddSleepEntry,
  onAddFoodEntry,
  onAddHealthMetric,
}: AddHealthEntryModalProps) {
  const [activeTab, setActiveTab] = useState("sleep")

  const handleClose = () => {
    onOpenChange(false)
    setActiveTab("sleep")
  }

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title="Add Health Entry"
      description="Track your health metrics, sleep, and food intake"
    >
      <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="sleep">Sleep</TabsTrigger>
            <TabsTrigger value="food">Food</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
          </TabsList>

          <TabsContent value="sleep">
            <AddSleepEntryModal
              open={true}
              onOpenChange={() => {}}
              onAddEntry={(entry) => {
                onAddSleepEntry(entry)
                handleClose()
              }}
              embedded={true}
            />
          </TabsContent>

          <TabsContent value="food">
            <AddFoodEntryModal
              open={true}
              onOpenChange={() => {}}
              onAddEntry={(entry) => {
                onAddFoodEntry(entry)
                handleClose()
              }}
              embedded={true}
            />
          </TabsContent>

          <TabsContent value="metrics">
            <AddHealthMetricModal
              open={true}
              onOpenChange={() => {}}
              onAddMetric={(metric) => {
                onAddHealthMetric(metric)
                handleClose()
              }}
              embedded={true}
            />
        </TabsContent>
      </Tabs>
    </ResponsiveModal>
  )
}
