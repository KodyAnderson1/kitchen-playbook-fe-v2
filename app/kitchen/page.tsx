import KitchenPageClient from "./KitchenPageClient"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Kitchen Inventory | Household Manager",
  description: "Manage your kitchen inventory, track expiration dates, and monitor stock levels.",
}

export default function KitchenPage() {
  return <KitchenPageClient />
}
