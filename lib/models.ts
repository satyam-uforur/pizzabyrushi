import type { ObjectId } from "mongodb"

export interface User {
  _id?: ObjectId
  email: string
  password: string
  name: string
  phone?: string
  address?: string
  role: "user" | "admin"
  createdAt: Date
  updatedAt: Date
}

export interface Pizza {
  _id?: ObjectId
  name: string
  basePrice: number
  description: string
  image?: string
  sizes: {
    small: number
    medium: number
    large: number
  }
  available: boolean
  category: string
  createdAt: Date
}

export interface CartItem {
  pizzaId: string
  quantity: number
  customization?: {
    base: string
    sauce: string
    cheese: string
    toppings: string[]
  }
  price: number
}

export interface Order {
  _id?: ObjectId
  userId: string
  items: CartItem[]
  totalPrice: number
  deliveryAddress: string
  status: "pending" | "preparing" | "ready" | "out_for_delivery" | "delivered" | "cancelled"
  paymentStatus: "pending" | "completed" | "failed"
  createdAt: Date
  updatedAt: Date
  estimatedDelivery?: Date
}

export interface Inventory {
  _id?: ObjectId
  itemName: string
  quantity: number
  unit: string
  reorderLevel: number
  lastUpdated: Date
}
