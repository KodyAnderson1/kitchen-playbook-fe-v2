"use client"

import { CheckCircle2, Clock, AlertTriangle, TrendingUp } from "lucide-react"
import type { Task } from "./task-manager"

interface TaskStatsProps {
  tasks: Task[]
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.status === "completed").length
  const pendingTasks = tasks.filter((task) => task.status === "pending").length
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress").length

  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === "completed") return false
    return new Date(task.dueDate) < new Date()
  }).length

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: Clock,
      color: "text-chart-1",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: CheckCircle2,
      color: "text-chart-3",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      icon: TrendingUp,
      color: "text-chart-2",
    },
    {
      title: "Overdue",
      value: overdueTasks,
      icon: AlertTriangle,
      color: "text-destructive",
    },
  ]

  return (
    <section>
      <h2 className="text-lg font-semibold mb-3 text-balance">Task Overview</h2>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-muted/20 rounded-2xl p-4 text-center">
              <Icon className={`h-5 w-5 ${stat.color} mx-auto mb-2`} />
              <div className="text-lg font-semibold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.title}</div>
            </div>
          )
        })}
      </div>

      <div className="bg-muted/20 rounded-2xl p-6">
        <h3 className="text-base font-semibold mb-4">Progress Summary</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>Completion Rate</span>
            <span className="font-medium">{completionRate}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <p className="font-medium text-chart-3">{completedTasks}</p>
              <p className="text-muted-foreground">Done</p>
            </div>
            <div className="text-center">
              <p className="font-medium text-chart-2">{inProgressTasks}</p>
              <p className="text-muted-foreground">Active</p>
            </div>
            <div className="text-center">
              <p className="font-medium text-muted-foreground">{pendingTasks}</p>
              <p className="text-muted-foreground">Pending</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
