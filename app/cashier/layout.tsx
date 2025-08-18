"use client"

import type React from "react"
import { DynamicTimeDisplay } from "@/components/cashier/dynamic-time-display"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { LogOut, User } from "lucide-react"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function CashierLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image src="/images/OranjPay-Black.png" alt="OranjPay" width={100} height={32} className="h-8 w-auto" />
            <div>
              <h1 className="text-xl font-semibold text-gray-900">POS System</h1>
              <p className="text-sm text-gray-600">Cashier Terminal</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <DynamicTimeDisplay />
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User className="h-4 w-4" />
              <span>{user?.name}</span>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">{children}</main>
    </div>
  )
}
