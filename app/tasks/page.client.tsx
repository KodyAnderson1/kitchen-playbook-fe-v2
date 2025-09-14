"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { TaskManager } from "@/components/tasks/task-manager"

export default function TasksPageClient() {
  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Task Management" />
      <main className="p-4 max-w-md mx-auto">
        <TaskManager />
      </main>
      <BottomNavigation activeTab="tasks" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
