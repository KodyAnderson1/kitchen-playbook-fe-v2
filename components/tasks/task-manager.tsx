"use client"

import { useState } from "react"
import { Plus, Filter, Calendar, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TaskList } from "./task-list"
import { AddTaskModal } from "./add-task-modal"
import { TaskStats } from "./task-stats"

export interface Task {
  id: string
  title: string
  description?: string
  category: string
  priority: "low" | "medium" | "high"
  status: "pending" | "in-progress" | "completed"
  dueDate?: string
  assignedTo?: string
  createdAt: string
  completedAt?: string
  recurring?: {
    frequency: "daily" | "weekly" | "monthly"
    interval: number
  }
}

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Clean refrigerator",
    description: "Deep clean and organize refrigerator shelves",
    category: "Kitchen",
    priority: "medium",
    status: "pending",
    dueDate: "2024-01-16",
    createdAt: "2024-01-10",
  },
  {
    id: "2",
    title: "Grocery shopping",
    description: "Buy items from weekly meal plan",
    category: "Shopping",
    priority: "high",
    status: "pending",
    dueDate: "2024-01-15",
    createdAt: "2024-01-12",
  },
  {
    id: "3",
    title: "Laundry - Whites",
    category: "Laundry",
    priority: "medium",
    status: "in-progress",
    createdAt: "2024-01-14",
    recurring: {
      frequency: "weekly",
      interval: 1,
    },
  },
  {
    id: "4",
    title: "Water plants",
    category: "Garden",
    priority: "low",
    status: "completed",
    createdAt: "2024-01-13",
    completedAt: "2024-01-14",
    recurring: {
      frequency: "weekly",
      interval: 2,
    },
  },
  {
    id: "5",
    title: "Vacuum living room",
    category: "Cleaning",
    priority: "medium",
    status: "pending",
    dueDate: "2024-01-17",
    createdAt: "2024-01-11",
  },
]

const categories = ["All", "Kitchen", "Cleaning", "Laundry", "Shopping", "Garden", "Maintenance", "Other"]
const priorities = ["All", "High", "Medium", "Low"]
const statuses = ["All", "Pending", "In Progress", "Completed"]

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [showAddModal, setShowAddModal] = useState(false)
  const [filterCategory, setFilterCategory] = useState("All")
  const [filterPriority, setFilterPriority] = useState("All")
  const [filterStatus, setFilterStatus] = useState("All")

  const filteredTasks = tasks.filter((task) => {
    const matchesCategory = filterCategory === "All" || task.category === filterCategory
    const matchesPriority = filterPriority === "All" || task.priority === filterPriority.toLowerCase()
    const matchesStatus = filterStatus === "All" || task.status === filterStatus.toLowerCase().replace(" ", "-")
    return matchesCategory && matchesPriority && matchesStatus
  })

  const handleAddTask = (newTask: Omit<Task, "id" | "createdAt">) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setTasks([...tasks, task])
    setShowAddModal(false)
  }

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)))
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  const handleToggleComplete = (taskId: string) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          const newStatus = task.status === "completed" ? "pending" : "completed"
          return {
            ...task,
            status: newStatus,
            completedAt: newStatus === "completed" ? new Date().toISOString() : undefined,
          }
        }
        return task
      }),
    )
  }

  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === "completed") return false
    return new Date(task.dueDate) < new Date()
  })

  const todayTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === "completed") return false
    const today = new Date().toISOString().split("T")[0]
    return task.dueDate === today
  })

  return (
    <div className="space-y-6">
      {/* Task Statistics */}
      <TaskStats tasks={tasks} />

      {/* Alerts for Overdue and Today's Tasks */}
      {(overdueTasks.length > 0 || todayTasks.length > 0) && (
        <section>
          <h2 className="text-lg font-semibold mb-3 text-balance">Alerts</h2>
          <div className="space-y-3">
            {overdueTasks.length > 0 && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                  <h3 className="font-medium text-destructive">Overdue Tasks</h3>
                </div>
                <div className="space-y-1">
                  {overdueTasks.map((task) => (
                    <div key={task.id} className="text-sm">
                      <span className="font-medium">{task.title}</span>
                      <span className="text-muted-foreground ml-2">
                        (Due: {new Date(task.dueDate!).toLocaleDateString()})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {todayTasks.length > 0 && (
              <div className="bg-orange-50/50 border border-orange-200/50 rounded-2xl p-4 dark:bg-orange-950/20 dark:border-orange-800/50">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-5 w-5 text-orange-600" />
                  <h3 className="font-medium text-orange-600">Due Today</h3>
                </div>
                <div className="space-y-1">
                  {todayTasks.map((task) => (
                    <div key={task.id} className="text-sm">
                      <span className="font-medium">{task.title}</span>
                      <Badge className="ml-2 text-xs rounded-full px-3 py-1" variant="secondary">
                        {task.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Filters and Add Button */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">All Tasks</h2>
          <Button onClick={() => setShowAddModal(true)} size="sm" className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>

        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <Select value={filterCategory} onValueChange={setFilterCategory}>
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

          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {priorities.map((priority) => (
                <SelectItem key={priority} value={priority}>
                  {priority}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          {filteredTasks.length} task{filteredTasks.length !== 1 ? "s" : ""} found
        </p>
      </section>

      {/* Task List */}
      <TaskList
        tasks={filteredTasks}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
        onToggleComplete={handleToggleComplete}
      />

      <AddTaskModal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        onAddTask={handleAddTask}
        categories={categories.filter((cat) => cat !== "All")}
      />
    </div>
  )
}
