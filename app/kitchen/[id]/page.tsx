import type { Metadata } from "next"
import { notFound } from "next/navigation"
import KitchenItemClientPage from "./KitchenItemClientPage"

interface KitchenItemPageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateMetadata(props: KitchenItemPageProps): Promise<Metadata> {
  const params = await props.params;
  return {
    title: `Kitchen Item ${params.id} | Household Manager`,
    description: "View detailed kitchen item information, expiration dates, and stock levels.",
  }
}

export default async function KitchenItemPage(props: KitchenItemPageProps) {
  const params = await props.params;
  if (!params.id || params.id === "undefined") {
    notFound()
  }

  return <KitchenItemClientPage params={params} />
}
