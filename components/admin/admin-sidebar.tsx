"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Store,
  CreditCard,
  Printer,
  UserCog,
  Truck,
  Gift,
  ChevronDown,
  ChevronRight,
  X,
  Warehouse,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Inventory", href: "/admin/inventory", icon: Warehouse },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Storefronts", href: "/admin/storefronts", icon: Store },
]

const management = [
  { name: "Users", href: "/admin/users", icon: UserCog },
  { name: "Drivers", href: "/admin/drivers", icon: Truck },
  { name: "Promotions", href: "/admin/promotions", icon: Gift },
]

const settings = [
  { name: "Payments", href: "/admin/payments", icon: CreditCard },
  { name: "POS", href: "/admin/pos", icon: Printer },
  { name: "Settings", href: "/admin/settings", icon: Settings },
]

export function AdminSidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()
  const [managementOpen, setManagementOpen] = useState(true)
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed top-0 left-0 z-40 w-64 h-full bg-white transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between h-16 px-6 border-b">
            <h2 className="text-lg font-semibold text-gray-900">Admin Panel</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="lg:hidden">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-8 overflow-y-auto">
            {/* Main Navigation */}
            <div>
              <ul className="space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                          isActive ? "bg-orange-100 text-orange-700" : "text-gray-700 hover:bg-gray-100",
                        )}
                      >
                        <item.icon className="mr-3 h-4 w-4" />
                        {item.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Management Section */}
            <div>
              <button
                onClick={() => setManagementOpen(!managementOpen)}
                className="flex items-center w-full px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider"
              >
                {managementOpen ? <ChevronDown className="mr-2 h-3 w-3" /> : <ChevronRight className="mr-2 h-3 w-3" />}
                Management
              </button>
              {managementOpen && (
                <ul className="mt-2 space-y-1">
                  {management.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                            isActive ? "bg-orange-100 text-orange-700" : "text-gray-700 hover:bg-gray-100",
                          )}
                        >
                          <item.icon className="mr-3 h-4 w-4" />
                          {item.name}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Settings Section */}
            <div>
              <button
                onClick={() => setSettingsOpen(!settingsOpen)}
                className="flex items-center w-full px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider"
              >
                {settingsOpen ? <ChevronDown className="mr-2 h-3 w-3" /> : <ChevronRight className="mr-2 h-3 w-3" />}
                Settings
              </button>
              {settingsOpen && (
                <ul className="mt-2 space-y-1">
                  {settings.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                            isActive ? "bg-orange-100 text-orange-700" : "text-gray-700 hover:bg-gray-100",
                          )}
                        >
                          <item.icon className="mr-3 h-4 w-4" />
                          {item.name}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}
