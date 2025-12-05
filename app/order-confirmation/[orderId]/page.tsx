"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Clock, MapPin, Phone } from "lucide-react"
import MenuHeader from "@/components/menu-header"

export default function OrderConfirmationPage() {
  const [orderId, setOrderId] = useState("")
  const router = useRouter()
  const params = useParams()

  useEffect(() => {
    const id = params.orderId as string
    if (id) {
      setOrderId(id)
    }
  }, [params])

  const handleContinueShopping = () => {
    router.push("/menu")
  }

  const handleTrackOrder = () => {
    router.push(`/order-tracking/${orderId}`)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <MenuHeader cartCount={0} onCartClick={() => {}} />

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground">Your delicious pizza is on the way</p>
        </div>

        <Card className="mb-6">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Order Number</p>
              <p className="font-bold text-lg font-mono">{orderId}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Estimated Time
                </p>
                <p className="font-semibold">30-45 minutes</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Status
                </p>
                <p className="font-semibold">Confirmed</p>
              </div>
            </div>

            <div className="p-4 border-2 border-orange-200 rounded-lg bg-orange-50">
              <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Questions?
              </p>
              <p className="text-sm font-medium">Call us at +1 (555) 123-4567</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <Button onClick={handleTrackOrder} size="lg" className="w-full bg-primary hover:bg-primary/90">
            Track Your Order
          </Button>
          <Button onClick={handleContinueShopping} size="lg" variant="outline" className="w-full bg-transparent">
            Continue Shopping
          </Button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg text-center text-sm text-blue-700">
          A confirmation email has been sent to your registered email address
        </div>
      </div>
    </main>
  )
}
