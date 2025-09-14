import MealPlanningClientPage from "./MealPlanningClientPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Meal Planning | Household Manager",
  description: "Plan your meals, create shopping lists, and organize your weekly menu.",
}

export default function MealPlanningPage() {
  return <MealPlanningClientPage />
}
