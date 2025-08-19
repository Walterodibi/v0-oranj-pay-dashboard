"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function HomePage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
    } else {
      // Redirect based on user role
      switch (user.role) {
        case "superadmin":
          router.push("/superadmin")
          break
        case "admin":
          router.push("/admin/dashboard")
          break
        case "cashier":
          router.push("/cashier")
          break
        default:
          router.push("/login")
      }
    }
  }, [user, router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">OranjPay Dashboard</h1>
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  )
}
