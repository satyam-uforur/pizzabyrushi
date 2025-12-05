"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Pizza } from "lucide-react"
import { useState } from "react"

interface PizzaCardProps {
  _id: string
  name: string
  description: string
  basePrice: number
  sizes: { small: number; medium: number; large: number }
  category: string
  onAddToCart: (pizzaId: string, size: string, price: number) => void
}

export default function PizzaCard({ _id, name, description, basePrice, sizes, category, onAddToCart }: PizzaCardProps) {
  const [selectedSize, setSelectedSize] = useState<"small" | "medium" | "large">("medium")

  const sizeNames: { [key: string]: string } = { small: "Small", medium: "Medium", large: "Large" }
  const currentPrice = sizes[selectedSize]

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
      <div className="bg-gradient-to-br from-orange-100 to-amber-100 h-48 flex items-center justify-center relative overflow-hidden">
        <Pizza className="w-24 h-24 text-primary opacity-30" />
        <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
          {category}
        </span>
      </div>

      <CardContent className="flex-1 flex flex-col p-4">
        <h3 className="font-semibold text-lg mb-1 text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground mb-4 flex-1">{description}</p>

        {/* Size Selection */}
        <div className="mb-4 space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Select Size</label>
          <div className="flex gap-2">
            {(["small", "medium", "large"] as const).map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex-1 py-2 px-2 text-xs font-medium rounded transition-all ${
                  selectedSize === size
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {sizeNames[size]}
              </button>
            ))}
          </div>
        </div>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${currentPrice.toFixed(2)}</span>
          <Button
            size="sm"
            onClick={() => onAddToCart(_id, selectedSize, currentPrice)}
            className="bg-primary hover:bg-primary/90"
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
