"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminHeader from "@/components/admin-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, AlertTriangle, Package } from "lucide-react"

interface InventoryItem {
  _id: string
  itemName: string
  quantity: number
  unit: string
  reorderLevel: number
  lastUpdated: string
}

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editQuantity, setEditQuantity] = useState("")
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const user = localStorage.getItem("user")

    if (!token) {
      router.push("/login")
      return
    }

    const userData = JSON.parse(user || "{}")
    if (userData.role !== "admin") {
      router.push("/menu")
      return
    }

    fetchInventory()
  }, [])

  const fetchInventory = async () => {
    try {
      const response = await fetch("/api/inventory")
      if (!response.ok) throw new Error("Failed to fetch inventory")

      const data = await response.json()
      setInventory(data)
    } catch (err) {
      setError("Failed to load inventory")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateQuantity = async (itemId: string) => {
    if (!editQuantity) return

    try {
      const response = await fetch("/api/inventory", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId,
          quantity: Number.parseInt(editQuantity),
        }),
      })

      if (!response.ok) throw new Error("Failed to update inventory")

      // Update local state
      setInventory((prev) =>
        prev.map((item) => (item._id === itemId ? { ...item, quantity: Number.parseInt(editQuantity) } : item)),
      )

      setEditingId(null)
      setEditQuantity("")
    } catch (err) {
      setError("Failed to update inventory")
      console.error(err)
    }
  }

  const isLowStock = (quantity: number, reorderLevel: number) => quantity <= reorderLevel

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <AdminHeader />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Inventory Management</h1>
          <Button variant="outline" onClick={() => router.push("/admin/dashboard")}>
            Back to Dashboard
          </Button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-red-600">{error}</div>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : inventory.length === 0 ? (
          <Card>
            <CardContent className="pt-12 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No inventory items found</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {inventory.map((item) => {
              const lowStock = isLowStock(item.quantity, item.reorderLevel)
              const isEditing = editingId === item._id

              return (
                <Card key={item._id} className={lowStock ? "border-red-300 bg-red-50/30" : ""}>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Item Name</p>
                        <p className="font-semibold flex items-center gap-2">
                          {item.itemName}
                          {lowStock && <AlertTriangle className="w-4 h-4 text-red-600" />}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Unit</p>
                        <p className="font-medium text-sm">{item.unit}</p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Reorder Level</p>
                        <p className="font-medium text-sm">{item.reorderLevel}</p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Current Stock</p>
                        {isEditing ? (
                          <Input
                            type="number"
                            value={editQuantity}
                            onChange={(e) => setEditQuantity(e.target.value)}
                            className="h-8"
                            autoFocus
                          />
                        ) : (
                          <p className={`font-bold text-lg ${lowStock ? "text-red-600" : "text-primary"}`}>
                            {item.quantity}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {isEditing ? (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleUpdateQuantity(item._id)}
                              className="bg-primary hover:bg-primary/90"
                            >
                              Save
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setEditingId(null)
                                setEditQuantity("")
                              }}
                            >
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingId(item._id)
                              setEditQuantity(item.quantity.toString())
                            }}
                          >
                            Edit
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
