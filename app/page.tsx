import type { Metadata } from "next"
import ClientHomePage from "./clientpage"

export const metadata: Metadata = {
  title: "Household Manager | Dashboard",
  description:
    "Comprehensive household inventory management with kitchen, meal planning, tasks, wardrobe, and health tracking.",
}

export default function HomePage() {
  return <ClientHomePage />
}
