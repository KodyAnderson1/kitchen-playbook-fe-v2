import type { Metadata } from "next"
import RecipeClientPage from "./RecipeClientPage"

interface RecipePageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateMetadata(props: RecipePageProps): Promise<Metadata> {
  const params = await props.params;
  // In a real app, you'd fetch the recipe data here
  return {
    title: `Recipe ${params.id} | Household Manager`,
    description: "View detailed recipe information, ingredients, and cooking instructions.",
  }
}

export default async function RecipePage(props: RecipePageProps) {
  const params = await props.params;
  return <RecipeClientPage params={params} />
}
