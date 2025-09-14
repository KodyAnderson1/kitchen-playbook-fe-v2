import type { Metadata } from "next"
import PopularRecipesClient from "./popular-client-page"

export const metadata: Metadata = {
  title: "Popular Recipes | Household Manager",
  description: "Discover trending and most popular recipes from the community.",
}

export default function PopularRecipesPage() {
  return <PopularRecipesClient />
}