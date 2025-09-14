import type { Metadata } from "next"
import FavoriteRecipesClient from "./favorites-client-page"

export const metadata: Metadata = {
  title: "Favorite Recipes | Household Manager",
  description: "Your favorite recipes collection - quick access to your most loved dishes.",
}

export default function FavoriteRecipesPage() {
  return <FavoriteRecipesClient />
}