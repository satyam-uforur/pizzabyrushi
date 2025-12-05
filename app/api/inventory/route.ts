import { getDatabase } from "@/lib/mongodb"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const db = await getDatabase()
    const inventoryCollection = db.collection("inventory")

    const inventory = await inventoryCollection.find({}).toArray()

    return NextResponse.json(inventory, { status: 200 })
  } catch (error) {
    console.error("Inventory fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch inventory" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { itemId, quantity } = await request.json()

    if (!itemId || quantity === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()
    const inventoryCollection = db.collection("inventory")

    const result = await inventoryCollection.updateOne(
      { _id: itemId },
      {
        $set: {
          quantity,
          lastUpdated: new Date(),
        },
      },
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Inventory updated successfully" }, { status: 200 })
  } catch (error) {
    console.error("Inventory update error:", error)
    return NextResponse.json({ error: "Failed to update inventory" }, { status: 500 })
  }
}
