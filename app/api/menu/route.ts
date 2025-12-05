import { getDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const db = await getDatabase()
    const pizzasCollection = db.collection("pizzas")

    const pizzas = await pizzasCollection.find({ available: true }).toArray()

    return NextResponse.json(pizzas, { status: 200 })
  } catch (error) {
    console.error("Menu fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch menu" }, { status: 500 })
  }
}
