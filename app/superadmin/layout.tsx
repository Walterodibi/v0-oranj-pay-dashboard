import type React from "react"
import { SuperAdminSidebar } from "@/components/superadmin/superadmin-sidebar"
import { SuperAdminHeader } from "@/components/superadmin/superadmin-header"

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <SuperAdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <SuperAdminHeader />
        <main className="flex-1 overflow-y-auto p-4">{children}</main>
      </div>
    </div>
  )
}
