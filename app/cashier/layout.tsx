"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { redirect } from "next/navigation"

export default function CashierLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (!user || user.role !== "cashier") {
    redirect("/login")
  }

  return <div className="min-h-screen bg-gray-50">{children}</div>
}
