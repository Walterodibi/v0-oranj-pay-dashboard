"use client"

import type React from "react"
import { useState } from "react"
import { Suspense } from "react"
import { SuperAdminSidebar } from "@/components/superadmin/superadmin-sidebar"
import { SuperAdminHeader } from "@/components/superadmin/superadmin-header"

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <SuperAdminHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Suspense fallback={<div>Loading...</div>}>
          <SuperAdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </Suspense>
        <main className="flex-1 lg:ml-64 bg-white mt-14">{children}</main>
      </div>
    </div>
  )
}
