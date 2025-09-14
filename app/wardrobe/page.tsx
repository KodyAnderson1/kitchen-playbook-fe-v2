import type { Metadata } from "next"
import WardrobeClientPage from "./WardrobeClientPage"

export const metadata: Metadata = {
  title: "Wardrobe Inventory | Household Manager",
  description: "Manage your clothing inventory, plan outfits, and track wear patterns.",
}

export default function WardrobePage() {
  return <WardrobeClientPage />
}
