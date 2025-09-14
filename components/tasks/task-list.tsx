"use client"

import { CheckCircle2, Clock, Calendar, User, MoreVertical, Repeat } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Task } from "./task-manager"

interface TaskListProps {
  tasks: Task[]
  onUpdateTask: (task: Task) => void
  onDeleteTask: (taskId: string) => void
  onToggleComplete: (taskId: string) => void
}

export function TaskList({ tasks, onUpdateTask, onDeleteTask, onToggleComplete }: TaskListProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "pending":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const formatDueDate = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const diffTime = date.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return "Overdue"
    if (diffDays === 0) return "Due today"
    if (diffDays === 1) return "Due tomorrow"
    return `Due in ${diffDays} days`
  }

  const isOverdue = (dueDate: string, status: string) => {
    if (status === "completed") return false
    return new Date(dueDate) < new Date()
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-muted/20 rounded-2xl p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="font-medium mb-2">No tasks found</h3>
        <p className="text-sm text-muted-foreground">All tasks completed or no tasks match your filters</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div key={task.id} className={`group bg-muted/20 rounded-2xl p-4 hover:bg-muted/30 hover:scale-[1.01] transition-all duration-200 ${task.status === "completed" ? "opacity-75" : ""}`}>
          <div className="flex items-start gap-3">
            <Checkbox
              checked={task.status === "completed"}
              onCheckedChange={() => onToggleComplete(task.id)}
              className="mt-1"
            />

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h3
                    className={`font-medium text-balance group-hover:text-primary transition-colors ${task.status === "completed" ? "line-through text-muted-foreground" : ""}`}
                  >
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className="text-sm text-muted-foreground mt-1 text-balance">{task.description}</p>
                  )}
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => {
                        /* TODO: Edit task */
                      }}
                    >
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDeleteTask(task.id)} className="text-destructive">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <Badge variant="secondary" className="text-xs rounded-full px-3 py-1">
                  {task.category}
                </Badge>
                <Badge className={`text-xs rounded-full px-3 py-1 ${getPriorityColor(task.priority)}`}>{task.priority}</Badge>
                <Badge className={`text-xs rounded-full px-3 py-1 ${getStatusColor(task.status)}`}>{task.status.replace("-", " ")}</Badge>
                {task.recurring && (
                  <Badge variant="outline" className="text-xs rounded-full px-3 py-1 flex items-center gap-1">
                    <Repeat className="h-3 w-3" />
                    {task.recurring.frequency}
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                {task.dueDate && (
                  <div
                    className={`flex items-center gap-1 ${
                      isOverdue(task.dueDate, task.status) ? "text-destructive font-medium" : ""
                    }`}
                  >
                    <Calendar className="h-3 w-3" />
                    {formatDueDate(task.dueDate)}
                  </div>
                )}

                {task.assignedTo && (
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {task.assignedTo}
                  </div>
                )}

                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Created {new Date(task.createdAt).toLocaleDateString()}
                </div>
              </div>

              {task.completedAt && (
                <div className="text-sm text-muted-foreground mt-1">
                  <CheckCircle2 className="h-3 w-3 inline mr-1" />
                  Completed {new Date(task.completedAt).toLocaleDateString()}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
