import type { Metadata } from "next"
import CategoryRecipesClient from "./category-recipes-client"

interface CategoryPageProps {
  params: Promise<{
    category: string
  }>
}

export async function generateMetadata(props: CategoryPageProps): Promise<Metadata> {
  const params = await props.params;
  const categoryName = params.category.charAt(0).toUpperCase() + params.category.slice(1)
  return {
    title: `${categoryName} Recipes | Household Manager`,
    description: `Browse ${categoryName.toLowerCase()} recipes and cooking ideas.`,
  }
}

export default async function CategoryRecipesPage(props: CategoryPageProps) {
  const params = await props.params;
  return <CategoryRecipesClient category={params.category} />
}