import type { Metadata } from "next"
import HealthPageClient from "./HealthPageClient"

export const metadata: Metadata = {
  title: "Health Diary | Household Manager",
  description: "Track your health metrics, sleep patterns, and food consumption.",
}

export default function HealthPage() {
  return <HealthPageClient />
}
