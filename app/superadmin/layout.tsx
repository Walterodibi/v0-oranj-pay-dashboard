"use client"

import type React from "react"
import { Suspense } from "react"
import { SuperAdminSidebar } from "@/components/superadmin/superadmin-sidebar"
import { SuperAdminHeader } from "@/components/superadmin/superadmin-header"

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <SuperAdminHeader />
      <div className="flex">
        <Suspense fallback={<div>Loading...</div>}>
          <SuperAdminSidebar />
        </Suspense>
        <main className="flex-1 ml-64">{children}</main>
      </div>
    </div>
  )
}
