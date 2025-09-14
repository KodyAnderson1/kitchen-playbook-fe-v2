"use client"

import { Header } from "@/components/header"
import { BottomNavigation } from "@/components/bottom-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Package } from "lucide-react"

interface KitchenItemPageProps {
  params: {
    id: string
  }
}

export default function KitchenItemClientPage({ params }: KitchenItemPageProps) {
  const handleQuickAdd = () => {
    console.log("Quick add clicked")
  }

  if (!params.id || params.id === "undefined") {
    return <div>Item not found</div>
  }

  // Mock data - in a real app, you'd fetch this based on the ID
  const item = {
    id: params.id,
    name: "Organic Milk",
    category: "Dairy",
    quantity: 2,
    unit: "bottles",
    location: "Refrigerator",
    expirationDate: "2024-01-15",
    purchaseDate: "2024-01-08",
    brand: "Organic Valley",
    notes: "Low-fat, organic certified",
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header title="Item Details" showBack />
      <main className="p-4 max-w-md mx-auto space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">{item.name}</CardTitle>
              <Badge variant="secondary">{item.category}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Quantity</p>
                  <p className="font-medium">
                    {item.quantity} {item.unit}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{item.location}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Expires</p>
                  <p className="font-medium">{item.expirationDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Purchased</p>
                  <p className="font-medium">{item.purchaseDate}</p>
                </div>
              </div>
            </div>

            {item.brand && (
              <div>
                <p className="text-sm text-muted-foreground">Brand</p>
                <p className="font-medium">{item.brand}</p>
              </div>
            )}

            {item.notes && (
              <div>
                <p className="text-sm text-muted-foreground">Notes</p>
                <p className="font-medium">{item.notes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <BottomNavigation activeTab="kitchen" />
      <FloatingActionButton onClick={handleQuickAdd} />
    </div>
  )
}
