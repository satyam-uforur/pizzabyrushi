"use client"

import { Pizza } from "lucide-react"

interface PizzaPreviewProps {
  base: string
  sauce: string
  cheese: string
  toppings: string[]
}

export default function PizzaPreview({ base, sauce, cheese, toppings }: PizzaPreviewProps) {
  const getSauceColor = (sauce: string) => {
    const colors: { [key: string]: string } = {
      tomato: "#dc2626",
      white: "#ffffff",
      bbq: "#92400e",
      pesto: "#15803d",
    }
    return colors[sauce] || "#dc2626"
  }

  const getCheeseLevel = (cheese: string) => {
    const levels: { [key: string]: number } = {
      light: 0.3,
      normal: 0.6,
      extra: 1,
    }
    return levels[cheese] || 0.6
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-b from-orange-50 to-amber-50 rounded-lg border-2 border-dashed border-orange-200 min-h-80">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Pizza Base */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-amber-200 to-amber-300 flex items-center justify-center shadow-lg">
          {/* Sauce Layer */}
          <div
            className="absolute inset-4 rounded-full"
            style={{
              backgroundColor: getSauceColor(sauce),
              opacity: 0.8,
            }}
          />

          {/* Cheese Layer */}
          <div
            className="absolute inset-4 rounded-full bg-yellow-300 opacity-0 transition-opacity"
            style={{
              opacity: getCheeseLevel(cheese) * 0.7,
            }}
          />

          {/* Toppings visualization */}
          <div className="absolute inset-0 flex items-center justify-center">
            {toppings.length > 0 ? (
              <div className="text-center">
                <div className="text-2xl">
                  {toppings.map((_, i) => (
                    <span key={i} className="inline-block mx-1">
                      {i % 3 === 0 ? "🍅" : i % 3 === 1 ? "🧅" : "🫒"}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <Pizza className="w-16 h-16 text-orange-600 opacity-20" />
            )}
          </div>
        </div>

        {/* Status Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <span className="text-xs bg-white/90 px-2 py-1 rounded font-medium">
            {base.charAt(0).toUpperCase() + base.slice(1)} Base
          </span>
          <span className="text-xs bg-white/90 px-2 py-1 rounded font-medium">
            {cheese.charAt(0).toUpperCase() + cheese.slice(1)} Cheese
          </span>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-muted-foreground">
        {toppings.length} topping{toppings.length !== 1 ? "s" : ""} selected
      </div>
    </div>
  )
}
