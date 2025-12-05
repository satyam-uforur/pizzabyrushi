"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import PizzaPreview from "@/components/pizza-preview"
import CustomizerStep from "@/components/customizer-step"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import MenuHeader from "@/components/menu-header"

export default function CustomizerPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [base, setBase] = useState("thin")
  const [sauce, setSauce] = useState("tomato")
  const [cheese, setCheese] = useState("normal")
  const [toppings, setToppings] = useState<string[]>([])
  const [cart, setCart] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  const baseOptions = [
    { id: "thin", label: "Thin Crust", description: "Light and crispy" },
    { id: "regular", label: "Regular Crust", description: "Classic choice" },
    { id: "thick", label: "Thick Crust", description: "Hearty and filling" },
    { id: "stuffed", label: "Stuffed Crust", description: "Cheesy edges" },
  ]

  const sauceOptions = [
    { id: "tomato", label: "Tomato", description: "Traditional" },
    { id: "white", label: "White Sauce", description: "Creamy" },
    { id: "bbq", label: "BBQ", description: "Smoky" },
    { id: "pesto", label: "Pesto", description: "Herby" },
  ]

  const cheeseOptions = [
    { id: "light", label: "Light", description: "Less cheese" },
    { id: "normal", label: "Normal", description: "Standard amount" },
    { id: "extra", label: "Extra", description: "Cheese lovers" },
  ]

  const toppingOptions = [
    { id: "pepperoni", label: "Pepperoni" },
    { id: "mushroom", label: "Mushroom" },
    { id: "onion", label: "Onion" },
    { id: "sausage", label: "Sausage" },
    { id: "bell_pepper", label: "Bell Pepper" },
    { id: "olive", label: "Olive" },
    { id: "pineapple", label: "Pineapple" },
    { id: "spinach", label: "Spinach" },
    { id: "bacon", label: "Bacon" },
  ]

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleAddCustomizedToCart = () => {
    const customizedItem = {
      pizzaId: "custom-" + Date.now(),
      pizzaName: "Custom Pizza",
      size: "medium",
      price: 12.99,
      quantity: 1,
      customization: {
        base,
        sauce,
        cheese,
        toppings,
      },
    }

    const updatedCart = [...cart, customizedItem]
    setCart(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
    router.push("/checkout")
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <MenuHeader cartCount={cart.length} onCartClick={() => {}} />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Preview Section */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold mb-4">Preview</h2>
            <PizzaPreview base={base} sauce={sauce} cheese={cheese} toppings={toppings} />
          </div>

          {/* Customization Section */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold mb-4">Customize Your Pizza</h2>

            {/* Step Indicator */}
            <div className="flex gap-2 mb-6">
              {[1, 2, 3, 4].map((step) => (
                <button
                  key={step}
                  onClick={() => setCurrentStep(step)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentStep === step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step}
                </button>
              ))}
            </div>

            {/* Step Content */}
            <div className="space-y-6">
              {currentStep === 1 && (
                <CustomizerStep
                  step={1}
                  title="Choose Your Base"
                  description="Select the crust type"
                  options={baseOptions}
                  selected={base}
                  onSelect={(value) => setBase(value as string)}
                />
              )}

              {currentStep === 2 && (
                <CustomizerStep
                  step={2}
                  title="Select Sauce"
                  description="Pick your favorite sauce"
                  options={sauceOptions}
                  selected={sauce}
                  onSelect={(value) => setSauce(value as string)}
                />
              )}

              {currentStep === 3 && (
                <CustomizerStep
                  step={3}
                  title="Cheese Amount"
                  description="How much cheese do you want?"
                  options={cheeseOptions}
                  selected={cheese}
                  onSelect={(value) => setCheese(value as string)}
                />
              )}

              {currentStep === 4 && (
                <CustomizerStep
                  step={4}
                  title="Add Toppings"
                  description="Choose your toppings (optional)"
                  options={toppingOptions}
                  selected={toppings}
                  onSelect={(value) => setToppings(value as string[])}
                  multiSelect
                />
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handlePreviousStep}
                  disabled={currentStep === 1}
                  variant="outline"
                  className="gap-2 bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>

                {currentStep < 4 ? (
                  <Button onClick={handleNextStep} className="flex-1 bg-primary hover:bg-primary/90 gap-2">
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button onClick={handleAddCustomizedToCart} className="flex-1 bg-primary hover:bg-primary/90">
                    Add to Cart ($12.99)
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <Card className="bg-white/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Order Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Base</p>
                <p className="font-semibold capitalize">{base}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Sauce</p>
                <p className="font-semibold capitalize">{sauce}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Cheese</p>
                <p className="font-semibold capitalize">{cheese}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Toppings</p>
                <p className="font-semibold">{toppings.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
