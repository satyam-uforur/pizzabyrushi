import { MongoClient } from "mongodb"

const mongoUri =
  process.env.MONGODB_URI ||
  "mongodb+srv://st290130:5Ajkd1AIJFp1YiJz@user.1zzwahx.mongodb.net/?retryWrites=true&w=majority&appName=USER"

async function seedDatabase() {
  const client = new MongoClient(mongoUri)

  try {
    await client.connect()
    const db = client.db("pizza_app")

    await db.createCollection("users").catch(() => {})
    await db.createCollection("pizzas").catch(() => {})
    await db.createCollection("orders").catch(() => {})
    await db.createCollection("inventory").catch(() => {})

    const pizzasCollection = db.collection("pizzas")
    const existingPizzas = await pizzasCollection.countDocuments()

    if (existingPizzas === 0) {
      const pizzas = [
        {
          name: "Margherita",
          basePrice: 8.99,
          description: "Fresh mozzarella, tomato, and basil",
          sizes: { small: 8.99, medium: 11.99, large: 14.99 },
          available: true,
          category: "Vegetarian",
          createdAt: new Date(),
        },
        {
          name: "Pepperoni",
          basePrice: 9.99,
          description: "Loaded with pepperoni slices",
          sizes: { small: 9.99, medium: 12.99, large: 15.99 },
          available: true,
          category: "Meat",
          createdAt: new Date(),
        },
        {
          name: "Veggie Supreme",
          basePrice: 9.49,
          description: "Bell peppers, onions, mushrooms, and olives",
          sizes: { small: 9.49, medium: 12.49, large: 15.49 },
          available: true,
          category: "Vegetarian",
          createdAt: new Date(),
        },
        {
          name: "Meat Lovers",
          basePrice: 11.99,
          description: "Pepperoni, sausage, bacon, and ham",
          sizes: { small: 11.99, medium: 14.99, large: 17.99 },
          available: true,
          category: "Meat",
          createdAt: new Date(),
        },
      ]

      await pizzasCollection.insertMany(pizzas)
      console.log("Pizzas seeded successfully")
    }

    const inventoryCollection = db.collection("inventory")
    const existingInventory = await inventoryCollection.countDocuments()

    if (existingInventory === 0) {
      const inventory = [
        { itemName: "Pizza Base", quantity: 100, unit: "pieces", reorderLevel: 20, lastUpdated: new Date() },
        { itemName: "Tomato Sauce", quantity: 50, unit: "liters", reorderLevel: 10, lastUpdated: new Date() },
        { itemName: "Mozzarella Cheese", quantity: 30, unit: "kg", reorderLevel: 5, lastUpdated: new Date() },
        { itemName: "Pepperoni", quantity: 25, unit: "kg", reorderLevel: 5, lastUpdated: new Date() },
      ]

      await inventoryCollection.insertMany(inventory)
      console.log("Inventory seeded successfully")
    }

    console.log("Database seeded successfully")
  } catch (error) {
    console.error("Seeding error:", error)
  } finally {
    await client.close()
  }
}

seedDatabase()
