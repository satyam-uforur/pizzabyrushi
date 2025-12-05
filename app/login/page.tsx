import LoginForm from "@/components/login-form"
import { Suspense } from "react"

export const metadata = {
  title: "Login - PizzaByRushikesh",
  description: "Sign in to your pizza delivery account",
}

function LoginContent() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
              π
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Welcome to PizzaByRushikesh</h1>
          <p className="text-muted-foreground mt-2">Your favorite pizza delivery app</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginContent />
    </Suspense>
  )
}
