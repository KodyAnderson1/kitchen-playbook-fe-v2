import type { Metadata } from "next"
import RecipeSearchClient from "./search-client-page"

export const metadata: Metadata = {
  title: "Search Recipes | Household Manager",
  description: "Search and discover recipes by ingredients, name, or cooking time.",
}

export default function RecipeSearchPage() {
  return <RecipeSearchClient />
}