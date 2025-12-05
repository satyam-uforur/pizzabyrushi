"use client"

import { Button } from "@/components/ui/button"
import { LogOut, Settings } from "lucide-react"
import { useRouter } from "next/navigation"

interface AdminHeaderProps {
  userName?: string
}

export default function AdminHeader({ userName }: AdminHeaderProps) {
  const router = useRouter()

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
          <span className="font-bold text-lg text-foreground hidden sm:inline">Admin Panel</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-foreground">{userName || "Admin"}</p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>

          <Button size="sm" variant="outline" className="gap-2 hidden sm:flex bg-transparent">
            <Settings className="w-4 h-4" />
            Settings
          </Button>

          <Button size="sm" variant="outline" onClick={handleLogout} className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </nav>
    </header>
  )
}
