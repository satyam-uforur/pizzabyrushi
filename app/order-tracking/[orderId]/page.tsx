"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import OrderTimeline from "@/components/order-timeline"
import MenuHeader from "@/components/menu-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, MapPin, Phone, Clock } from "lucide-react"

interface Order {
  _id: string
  status: "pending" | "preparing" | "ready" | "out_for_delivery" | "delivered" | "cancelled"
  totalPrice: number
  items: any[]
  deliveryAddress: string
  customerInfo?: {
    phone: string
    fullName: string
  }
  createdAt: string
  estimatedDelivery?: string
}

export default function OrderTrackingPage() {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const params = useParams()
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    const orderId = params.orderId as string
    if (orderId) {
      fetchOrder(orderId)
    }
  }, [params])

  const fetchOrder = async (orderId: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}`)
      if (!response.ok) {
        throw new Error("Failed to fetch order")
      }

      const data = await response.json()
      setOrder(data)
    } catch (err) {
      setError("Failed to load order. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
        <MenuHeader cartCount={0} onCartClick={() => {}} />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="h-96 bg-muted rounded-lg animate-pulse" />
        </div>
      </main>
    )
  }

  if (error || !order) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
        <MenuHeader cartCount={0} onCartClick={() => {}} />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 mb-6">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-red-600">{error || "Order not found"}</div>
          </div>
          <Button onClick={() => router.push("/menu")}>Back to Menu</Button>
        </div>
      </main>
    )
  }

  const statusLabels: { [key: string]: string } = {
    pending: "Order Confirmed",
    preparing: "Preparing",
    ready: "Ready for Delivery",
    out_for_delivery: "Out for Delivery",
    delivered: "Delivered",
    cancelled: "Cancelled",
  }

  const createdDate = new Date(order.createdAt)
  const estimatedTime = new Date(createdDate.getTime() + 45 * 60000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <MenuHeader cartCount={0} onCartClick={() => {}} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button onClick={() => router.push("/menu")} className="text-sm text-primary hover:underline mb-4">
            ← Back to Menu
          </button>
          <h1 className="text-3xl font-bold text-foreground">Track Your Order</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
                <CardTitle>Order Status</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <OrderTimeline status={order.status} />
              </CardContent>
            </Card>
          </div>

          {/* Order Details Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Estimated Time */}
            <Card>
              <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Clock className="w-4 h-4" />
                  Estimated Time
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-2xl font-bold text-primary">{estimatedTime}</p>
                <p className="text-xs text-muted-foreground mt-1">Expected delivery time</p>
              </CardContent>
            </Card>

            {/* Delivery Address */}
            <Card>
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <MapPin className="w-4 h-4" />
                  Delivery To
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm font-medium">{order.customerInfo?.fullName}</p>
                <p className="text-xs text-muted-foreground mt-2 break-words">{order.deliveryAddress}</p>
              </CardContent>
            </Card>

            {/* Contact */}
            {order.customerInfo?.phone && (
              <Card>
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Phone className="w-4 h-4" />
                    Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-sm font-medium">{order.customerInfo.phone}</p>
                </CardContent>
              </Card>
            )}

            {/* Total */}
            <Card>
              <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b pb-3">
                <CardTitle className="text-base">Order Total</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-2xl font-bold text-primary">${order.totalPrice.toFixed(2)}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Order Items */}
        <Card className="mt-6">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.pizzaName || "Custom Pizza"}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.size.charAt(0).toUpperCase() + item.size.slice(1)} × {item.quantity}
                    </p>
                    {item.customization && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {item.customization.base} • {item.customization.sauce} • {item.customization.toppings.length}{" "}
                        toppings
                      </p>
                    )}
                  </div>
                  <p className="font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
