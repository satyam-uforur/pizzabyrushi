"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { ChevronRight, Check, Clock, Truck, Pizza, Settings2, Users, Package } from "lucide-react"

export default function PizzaDeliveryHero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="fixed inset-0 pointer-events-none">
        {/* Base layer */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50" />

        {/* Parallax moving layers */}
        <div className="absolute inset-0 opacity-30" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-200 to-orange-100 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-0 w-80 h-80 bg-gradient-to-tr from-yellow-100 to-amber-50 rounded-full blur-3xl" />
        </div>

        {/* Pizza and ingredient silhouettes */}
        <div className="absolute top-1/4 left-1/4 opacity-10" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
          <Pizza className="w-40 h-40 text-amber-900" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-20 backdrop-blur-md bg-white/70 border-b border-orange-100">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center text-white font-bold">
                π
              </div>
              <span className="font-bold text-lg text-foreground">PizzaByRushi</span>
            </div>
            <div className="flex items-center gap-6">
              <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition">
                Orders
              </button>
              <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition">
                Track
              </button>
              <button
                onClick={() => (window.location.href = "/login")}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition"
              >
                Sign In
              </button>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center items-center px-4 py-20">
          <div className="max-w-6xl mx-auto w-full">
            {/* Main Title */}
            <div className="mb-20 text-center">
              <h1 className="text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
                Pizza Delivery{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                  Application
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-balance">
                Experience premium pizza delivery with real-time tracking, custom creation, and seamless checkout
              </p>
              <button
                onClick={() => (window.location.href = "/menu")}
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition"
              >
                Get Started <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Floating Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 perspective">
              {/* User Dashboard Card */}
              <FloatingCard
                delay={0}
                title="User Dashboard"
                icon={Users}
                description="View orders, saved preferences, and delivery status"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Recent Order</span>
                    <span className="text-green-600 font-semibold">Delivered</span>
                  </div>
                  <div className="bg-muted rounded p-2 text-xs">
                    <div className="font-medium mb-1">Margherita Special</div>
                    <div className="text-muted-foreground">$14.99 • 2 days ago</div>
                  </div>
                </div>
              </FloatingCard>

              {/* Pizza Customizer Card */}
              <FloatingCard
                delay={1}
                title="Pizza Customizer"
                icon={Settings2}
                description="Build your perfect pizza in 4 steps"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-xs text-primary-foreground">
                      1
                    </div>
                    <span className="text-xs font-medium">Base</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center text-xs">2</div>
                    <span className="text-xs text-muted-foreground">Sauce</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center text-xs">3</div>
                    <span className="text-xs text-muted-foreground">Cheese</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center text-xs">4</div>
                    <span className="text-xs text-muted-foreground">Toppings</span>
                  </div>
                </div>
              </FloatingCard>

              {/* Order Tracking Card */}
              <FloatingCard
                delay={2}
                title="Order Status"
                icon={Truck}
                description="Real-time order lifecycle visualization"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-xs font-medium">Received</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-xs font-medium">In Kitchen</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-600 animate-spin" />
                    <span className="text-xs font-medium">Delivery</span>
                  </div>
                </div>
              </FloatingCard>

              {/* Checkout Card */}
              <FloatingCard delay={3} title="Secure Checkout" icon={Package} description="Fast payment with Razorpay">
                <div className="space-y-2">
                  <div className="bg-muted rounded p-2 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>$14.99</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery</span>
                      <span>$2.99</span>
                    </div>
                    <div className="border-t border-border pt-1 mt-1 flex justify-between font-semibold">
                      <span>Total</span>
                      <span>$17.98</span>
                    </div>
                  </div>
                  <div className="text-xs text-green-600 flex items-center gap-1">
                    <Check className="w-3 h-3" /> TEST MODE
                  </div>
                </div>
              </FloatingCard>

              {/* Auth Flow Card */}
              <FloatingCard delay={4} title="Authentication" icon={Users} description="Secure user & admin login">
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 p-2 bg-muted rounded">
                    <span className="w-2 h-2 bg-green-600 rounded-full" />
                    <span className="font-medium">User Login</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-muted rounded">
                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                    <span className="font-medium">Admin Login</span>
                  </div>
                  <div className="text-muted-foreground flex items-center gap-1 text-xs">
                    <span>•</span> Email verification
                  </div>
                </div>
              </FloatingCard>

              {/* Admin Inventory Card */}
              <FloatingCard
                delay={5}
                title="Inventory Management"
                icon={Package}
                description="Real-time stock monitoring"
              >
                <div className="space-y-2 text-xs">
                  <InventoryItem label="Pizza Base" value={85} warning={false} />
                  <InventoryItem label="Sauce" value={92} warning={false} />
                  <InventoryItem label="Cheese" value={18} warning={true} />
                  <InventoryItem label="Veggies" value={65} warning={false} />
                </div>
              </FloatingCard>

              {/* Admin Dashboard Card */}
              <FloatingCard
                delay={6}
                title="Admin Dashboard"
                icon={Settings2}
                description="Manage orders and operations"
              >
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Active Orders</span>
                    <span className="font-bold text-lg">12</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Today Revenue</span>
                    <span className="font-bold">$428</span>
                  </div>
                </div>
              </FloatingCard>

              {/* Real-time Sync Card */}
              <FloatingCard delay={7} title="Real-time Sync" icon={Clock} description="Live updates across all systems">
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                    <span>Connected</span>
                  </div>
                  <div className="text-muted-foreground">User & Admin dashboards sync instantly</div>
                  <div className="bg-muted rounded p-2 text-xs">Last sync: 2s ago</div>
                </div>
              </FloatingCard>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 border-t border-orange-100">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Everything You Need</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureItem
                title="4-Step Customization"
                description="Create your perfect pizza with base, sauce, cheese, and topping selections"
              />
              <FeatureItem
                title="Real-time Tracking"
                description="Track your order from kitchen to doorstep with live status updates"
              />
              <FeatureItem
                title="Secure Payments"
                description="Fast and secure checkout powered by Razorpay with test mode badge"
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-orange-100 bg-orange-50/30 py-12 px-4">
          <div className="max-w-6xl mx-auto text-center text-muted-foreground text-sm">
            <p>© 2025 PizzaByRushikesh. Premium pizza delivery application.</p>
          </div>
        </footer>
      </div>
    </main>
  )
}

function FloatingCard({
  delay,
  title,
  icon: Icon,
  description,
  children,
}: {
  delay: number
  title: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  children: React.ReactNode
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="group"
      style={{
        animation: `floatIn 0.6s ease-out ${delay * 0.1}s both`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <style jsx>{`
        @keyframes floatIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div
        className={`relative h-full p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 ${
          isHovered ? "bg-white/95 shadow-2xl scale-105" : "bg-white/70 shadow-lg hover:shadow-xl"
        } border border-white/50`}
        style={{
          transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        }}
      >
        {/* Glossy shine effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none" />

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground text-sm">{title}</h3>
          </div>

          <p className="text-xs text-muted-foreground mb-4">{description}</p>

          <div className="text-xs text-card-foreground">{children}</div>
        </div>
      </div>
    </div>
  )
}

function InventoryItem({ label, value, warning }: { label: string; value: number; warning: boolean }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className={warning ? "text-red-600 font-medium" : ""}>{label}</span>
        <span className="text-muted-foreground">{value}%</span>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all ${
            warning ? "bg-red-500" : "bg-gradient-to-r from-orange-400 to-amber-500"
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
      {warning && <div className="text-xs text-red-600 mt-1">⚠ Low stock</div>}
    </div>
  )
}

function FeatureItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg flex items-center justify-center">
        <Check className="w-6 h-6 text-primary" />
      </div>
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  )
}
