import type { Metadata } from "next"
import RecipesClientPage from "./recipes-client-page"

export const metadata: Metadata = {
  title: "Recipe Manager | Household Manager",
  description: "Manage your recipes, plan meals, and track nutritional information.",
}

export default function RecipesPage() {
  return <RecipesClientPage />
}
