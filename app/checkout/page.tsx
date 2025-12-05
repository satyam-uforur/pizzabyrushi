"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import CheckoutForm from "@/components/checkout-form"
import MenuHeader from "@/components/menu-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

interface CartItem {
  pizzaId: string
  pizzaName?: string
  size: string
  price: number
  quantity: number
  customization?: {
    base: string
    sauce: string
    cheese: string
    toppings: string[]
  }
}

const DELIVERY_FEE = 2.99

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (!token) {
      router.push("/login")
      return
    }

    setUser(userData ? JSON.parse(userData) : null)

    const savedCart = localStorage.getItem("cart")
    if (!savedCart) {
      router.push("/menu")
      return
    }

    const parsedCart = JSON.parse(savedCart)
    if (parsedCart.length === 0) {
      router.push("/menu")
      return
    }

    setCart(parsedCart)
  }, [])

  const handleCheckout = async (formData: any) => {
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          userId: user?.id,
          items: cart,
          totalPrice: subtotal + DELIVERY_FEE,
          deliveryAddress: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
          customerInfo: formData,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Failed to create order")
        return
      }

      // Clear cart and redirect to order confirmation
      localStorage.removeItem("cart")
      router.push(`/order-confirmation/${data.orderId}`)
    } catch (err) {
      setError("An error occurred. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = subtotal + DELIVERY_FEE

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
        <MenuHeader cartCount={0} onCartClick={() => {}} />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">Your cart is empty</p>
            <button
              onClick={() => router.push("/menu")}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <MenuHeader cartCount={cart.length} onCartClick={() => router.push("/menu")} />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-red-600">{error}</div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <CheckoutForm totalPrice={total} onSubmit={handleCheckout} loading={loading} />
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20 bg-white/70 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {cart.map((item, index) => (
                    <div
                      key={`${item.pizzaId}-${item.size}-${index}`}
                      className="flex items-start justify-between p-3 bg-muted rounded"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.pizzaName || "Custom Pizza"}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.size.charAt(0).toUpperCase() + item.size.slice(1)}
                          {item.customization && " • Customized"}
                        </p>
                        {item.customization && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {item.customization.base} • {item.customization.sauce}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <p className="font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="font-semibold">${DELIVERY_FEE.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold border-t border-border pt-2">
                    <span>Total</span>
                    <span className="text-primary text-lg">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-3 bg-green-50 border border-green-200 rounded text-xs text-green-700">
                  ✓ Test mode enabled. Use any test card to complete payment.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
