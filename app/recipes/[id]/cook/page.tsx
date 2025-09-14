import { CookingClient } from "./CookingClient"

export default function CookingPage({ params }: { params: { id: string } }) {
  return <CookingClient recipeId={params.id} />
}