"use client"

import { Check, UtensilsCrossed, Truck } from "lucide-react"

interface OrderTimelineProps {
  status: "pending" | "preparing" | "ready" | "out_for_delivery" | "delivered" | "cancelled"
}

export default function OrderTimeline({ status }: OrderTimelineProps) {
  const statuses = [
    {
      id: "pending",
      label: "Order Confirmed",
      description: "Your order has been received",
      icon: Check,
    },
    {
      id: "preparing",
      label: "Preparing",
      description: "Your pizza is being prepared",
      icon: UtensilsCrossed,
    },
    {
      id: "ready",
      label: "Ready for Delivery",
      description: "Your pizza is ready",
      icon: Check,
    },
    {
      id: "out_for_delivery",
      label: "Out for Delivery",
      description: "On the way to you",
      icon: Truck,
    },
    {
      id: "delivered",
      label: "Delivered",
      description: "Order completed",
      icon: Check,
    },
  ]

  const statusOrder = ["pending", "preparing", "ready", "out_for_delivery", "delivered"]
  const currentStatusIndex = statusOrder.indexOf(status as any)

  return (
    <div className="space-y-4">
      {statuses.map((step, index) => {
        const isCompleted = index <= currentStatusIndex
        const isCurrent = index === currentStatusIndex
        const Icon = step.icon

        return (
          <div key={step.id} className="flex gap-4">
            {/* Timeline dot and line */}
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isCompleted
                    ? "bg-green-500 text-white"
                    : isCurrent
                      ? "bg-primary text-primary-foreground animate-pulse"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              {index < statuses.length - 1 && (
                <div className={`w-1 h-12 mt-2 ${isCompleted ? "bg-green-500" : "bg-muted"}`} />
              )}
            </div>

            {/* Status content */}
            <div className="pt-2 pb-4">
              <h3
                className={`font-semibold text-sm ${
                  isCompleted ? "text-foreground" : isCurrent ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {step.label}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
