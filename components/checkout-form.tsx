"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Clock } from "lucide-react"

interface CheckoutFormProps {
  totalPrice: number
  onSubmit: (formData: any) => void
  loading: boolean
}

export default function CheckoutForm({ totalPrice, onSubmit, loading }: CheckoutFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    deliveryTime: "asap",
    specialInstructions: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.fullName || !formData.phone || !formData.address || !formData.city || !formData.zipCode) {
      alert("Please fill in all required fields")
      return
    }
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Delivery Address */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Delivery Address
          </CardTitle>
          <CardDescription>Where should we deliver your pizza?</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Full Name *</label>
            <Input
              type="text"
              name="fullName"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Email</label>
              <Input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Phone *</label>
              <Input
                type="tel"
                name="phone"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Address *</label>
            <Input
              type="text"
              name="address"
              placeholder="123 Main Street"
              value={formData.address}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1 block">City *</label>
              <Input
                type="text"
                name="city"
                placeholder="New York"
                value={formData.city}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Zip Code *</label>
              <Input
                type="text"
                name="zipCode"
                placeholder="10001"
                value={formData.zipCode}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Options */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Delivery Options
          </CardTitle>
          <CardDescription>When would you like your pizza?</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Delivery Time</label>
            <select
              name="deliveryTime"
              value={formData.deliveryTime}
              onChange={handleChange}
              disabled={loading}
              className="w-full px-3 py-2 border border-input rounded-md bg-background"
            >
              <option value="asap">ASAP (30-45 mins)</option>
              <option value="1hour">Within 1 hour</option>
              <option value="2hours">Within 2 hours</option>
              <option value="scheduled">Schedule for later</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Special Instructions</label>
            <textarea
              name="specialInstructions"
              placeholder="Any special requests? (ring bell, leave at door, etc.)"
              value={formData.specialInstructions}
              onChange={handleChange}
              disabled={loading}
              rows={3}
              className="w-full px-3 py-2 border border-input rounded-md bg-background"
            />
          </div>
        </CardContent>
      </Card>

      <Button type="submit" disabled={loading} size="lg" className="w-full bg-primary hover:bg-primary/90">
        {loading ? "Processing..." : `Pay $${totalPrice.toFixed(2)}`}
      </Button>
    </form>
  )
}
