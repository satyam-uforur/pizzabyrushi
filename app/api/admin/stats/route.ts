import { getDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const db = await getDatabase()
    const ordersCollection = db.collection("orders")

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const todayOrders = await ordersCollection
      .aggregate([
        {
          $match: {
            createdAt: { $gte: today },
            status: { $ne: "cancelled" },
          },
        },
        {
          $group: {
            _id: null,
            count: { $sum: 1 },
            revenue: { $sum: "$totalPrice" },
          },
        },
      ])
      .toArray()

    const activeOrders = await ordersCollection.countDocuments({
      status: { $in: ["pending", "preparing", "ready", "out_for_delivery"] },
    })

    const stats = {
      totalOrders: todayOrders[0]?.count || 0,
      totalRevenue: todayOrders[0]?.revenue || 0,
      activeOrders,
    }

    return NextResponse.json(stats, { status: 200 })
  } catch (error) {
    console.error("Stats fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
