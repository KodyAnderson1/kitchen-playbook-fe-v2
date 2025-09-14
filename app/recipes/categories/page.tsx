import type { Metadata } from "next"
import RecipeCategoriesClient from "./categories-client-page"

export const metadata: Metadata = {
  title: "Recipe Categories | Household Manager",
  description: "Browse recipes by category - breakfast, lunch, dinner, desserts and more.",
}

export default function RecipeCategoriesPage() {
  return <RecipeCategoriesClient />
}