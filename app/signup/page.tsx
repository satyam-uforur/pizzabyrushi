import SignupForm from "@/components/signup-form"
import { Suspense } from "react"

export const metadata = {
  title: "Sign Up - PizzaByRushikesh",
  description: "Create a new pizza delivery account",
}

function SignupContent() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
              π
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Join PizzaByRushikesh</h1>
          <p className="text-muted-foreground mt-2">Create your account to get started</p>
        </div>
        <SignupForm />
      </div>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignupContent />
    </Suspense>
  )
}
