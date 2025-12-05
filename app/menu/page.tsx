"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import MenuHeader from "@/components/menu-header"
import PizzaCard from "@/components/pizza-card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Pizza {
  _id: string
  name: string
  description: string
  basePrice: number
  sizes: { small: number; medium: number; large: number }
  category: string
  available: boolean
}

interface CartItem {
  pizzaId: string
  size: string
  price: number
  quantity: number
  pizzaName?: string
}

export default function MenuPage() {
  const [pizzas, setPizzas] = useState<Pizza[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showCart, setShowCart] = useState(false)
  const [filteredCategory, setFilteredCategory] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    fetchPizzas()
    loadCartFromStorage()
  }, [])

  useEffect(() => {
    saveCartToStorage()
  }, [cart])

  const fetchPizzas = async () => {
    try {
      const response = await fetch("/api/menu")
      if (!response.ok) throw new Error("Failed to fetch pizzas")

      const data = await response.json()
      setPizzas(data)
    } catch (err) {
      setError("Failed to load menu. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const saveCartToStorage = () => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }

  const loadCartFromStorage = () => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }

  const handleAddToCart = (pizzaId: string, size: string, price: number) => {
    const pizza = pizzas.find((p) => p._id === pizzaId)
    const key = `${pizzaId}-${size}`

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => `${item.pizzaId}-${item.size}` === key)

      if (existingItem) {
        return prevCart.map((item) =>
          `${item.pizzaId}-${item.size}` === key ? { ...item, quantity: item.quantity + 1 } : item,
        )
      } else {
        return [
          ...prevCart,
          {
            pizzaId,
            size,
            price,
            quantity: 1,
            pizzaName: pizza?.name,
          },
        ]
      }
    })
  }

  const handleRemoveFromCart = (pizzaId: string, size: string) => {
    setCart((prevCart) => prevCart.filter((item) => !(item.pizzaId === pizzaId && item.size === size)))
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      setError("Your cart is empty")
      return
    }
    router.push("/customizer")
  }

  const categories = ["All", ...new Set(pizzas.map((p) => p.category))]
  const displayedPizzas =
    filteredCategory && filteredCategory !== "All" ? pizzas.filter((p) => p.category === filteredCategory) : pizzas

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <MenuHeader cartCount={cartCount} onCartClick={() => setShowCart(!showCart)} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-red-600">{error}</div>
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Category Filter */}
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-muted-foreground mb-3">Filter by Category</h2>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilteredCategory(cat === "All" ? null : cat)}
                    className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                      (filteredCategory === null && cat === "All") || filteredCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Pizza Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-80 bg-muted rounded-lg animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {displayedPizzas.length > 0 ? (
                  displayedPizzas.map((pizza) => <PizzaCard key={pizza._id} {...pizza} onAddToCart={handleAddToCart} />)
                ) : (
                  <div className="col-span-full text-center py-12">
                    <p className="text-muted-foreground">No pizzas available in this category</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cart Sidebar */}
          <div className="lg:col-span-1">
            <Card className={`sticky top-20 ${showCart ? "block" : "hidden lg:block"}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Your Cart
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">Your cart is empty</p>
                ) : (
                  <>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {cart.map((item) => (
                        <div
                          key={`${item.pizzaId}-${item.size}`}
                          className="flex items-center justify-between p-2 bg-muted rounded"
                        >
                          <div className="flex-1">
                            <p className="text-xs font-medium">{item.pizzaName}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.size.charAt(0).toUpperCase() + item.size.slice(1)} x{item.quantity}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-semibold text-primary">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <button
                              onClick={() => handleRemoveFromCart(item.pizzaId, item.size)}
                              className="text-xs text-red-600 hover:underline mt-1"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-border pt-3 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Delivery</span>
                        <span className="font-semibold">$2.99</span>
                      </div>
                      <div className="flex justify-between text-base font-bold border-t border-border pt-2">
                        <span>Total</span>
                        <span className="text-primary">${(cartTotal + 2.99).toFixed(2)}</span>
                      </div>
                    </div>

                    <Button onClick={handleCheckout} className="w-full bg-primary hover:bg-primary/90">
                      Continue
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
