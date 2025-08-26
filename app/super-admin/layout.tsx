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
      <div className="flex h-screen bg-white">
        <SuperAdminSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <SuperAdminHeader />
          <main className="flex-1 overflow-y-auto bg-white">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
