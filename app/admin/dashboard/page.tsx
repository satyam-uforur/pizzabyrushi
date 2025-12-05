"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminHeader from "@/components/admin-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Package, TrendingUp, Clock } from "lucide-react"
import Link from "next/link"

interface Stats {
  totalOrders: number
  totalRevenue: number
  activeOrders: number
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (!token) {
      router.push("/login")
      return
    }

    const parsedUser = userData ? JSON.parse(userData) : null
    if (parsedUser?.role !== "admin") {
      router.push("/menu")
      return
    }

    setUser(parsedUser)
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/admin/stats")
      if (!response.ok) throw new Error("Failed to fetch stats")

      const data = await response.json()
      setStats(data)
    } catch (err) {
      setError("Failed to load stats")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <AdminHeader userName={user?.name} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-foreground">Admin Dashboard</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-red-600">{error}</div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="w-5 h-5 text-primary" />
                Today's Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-8 bg-muted rounded animate-pulse" />
              ) : (
                <p className="text-3xl font-bold text-primary">${stats?.totalRevenue.toFixed(2)}</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Package className="w-5 h-5 text-primary" />
                Total Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-8 bg-muted rounded animate-pulse" />
              ) : (
                <p className="text-3xl font-bold text-primary">{stats?.totalOrders}</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Clock className="w-5 h-5 text-primary" />
                Active Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-8 bg-muted rounded animate-pulse" />
              ) : (
                <p className="text-3xl font-bold text-primary">{stats?.activeOrders}</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Management Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Order Management */}
          <Card>
            <CardHeader>
              <CardTitle>Order Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Manage and track customer orders in real-time</p>
              <Link href="/admin/orders">
                <Button className="w-full bg-primary hover:bg-primary/90">View Orders</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Inventory Management */}
          <Card>
            <CardHeader>
              <CardTitle>Inventory Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Monitor stock levels and update inventory</p>
              <Link href="/admin/inventory">
                <Button className="w-full bg-primary hover:bg-primary/90">Manage Inventory</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
