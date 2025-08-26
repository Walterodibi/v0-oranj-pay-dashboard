"use client"

import type React from "react"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { SuperAdminSidebar } from "@/components/super-admin/super-admin-sidebar"
import { SuperAdminHeader } from "@/components/super-admin/super-admin-header"

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedRoute requiredRole="super-admin">
      <div className="min-h-screen bg-white">
        <SuperAdminHeader />
        <div className="flex">
          <SuperAdminSidebar />
          <main className="flex-1 min-h-[calc(100vh-56px)] overflow-y-auto bg-white">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
