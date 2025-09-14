import type { Metadata } from "next"
import TasksPageClient from "@/app/tasks/page.client";

export const metadata: Metadata = {
  title: "Task Management | Household Manager",
  description: "Organize and track your household tasks, set priorities, and manage deadlines.",
}

export default function TasksPage() {
  return <TasksPageClient />
}
