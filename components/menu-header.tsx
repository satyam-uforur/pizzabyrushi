"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart, LogOut, Menu } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface MenuHeaderProps {
  cartCount: number
  onCartClick: () => void
}

export default function MenuHeader({ cartCount, onCartClick }: MenuHeaderProps) {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 border-b border-orange-100">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center text-white font-bold">
            π
          </div>
          <span className="font-bold text-lg text-foreground hidden sm:inline">PizzaByRushikesh</span>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={onCartClick} className="relative p-2 hover:bg-muted rounded-lg transition">
            <ShoppingCart className="w-5 h-5 text-foreground" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <Button size="sm" variant="outline" onClick={handleLogout} className="gap-2 hidden sm:flex bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-muted rounded-lg transition sm:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-orange-100 bg-white/50 px-4 py-3">
          <Button size="sm" variant="outline" onClick={handleLogout} className="w-full gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      )}
    </header>
  )
}
