"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Home,
  BarChart3,
  ShoppingCart,
  Package,
  Users,
  UserCog,
  Store,
  CreditCard,
  Settings,
  ChevronDown,
  ChevronRight,
  Shield,
  Truck,
  Gift,
  X,
  Tag,
  Building,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navigation = [
  { name: "Home", href: "/superadmin", icon: Home },
  { name: "Orders", href: "/superadmin/transactions", icon: ShoppingCart, badge: "3" },
  { name: "Products", href: "/superadmin/products", icon: Package },
  { name: "Customers", href: "/superadmin/customers", icon: Users },
  { name: "Analytics", href: "/superadmin/analytics", icon: BarChart3 },
  { name: "Marketing", href: "/superadmin/promotions", icon: Tag },
  { name: "Discounts", href: "/superadmin/loyalty", icon: Gift },
  { name: "Content", href: "/superadmin/storefronts", icon: Store },
]

const userManagement = [
  { name: "Admin Management", href: "/superadmin/admin-management", icon: UserCog },
  { name: "Cashier Management", href: "/superadmin/cashier-management", icon: Shield },
  { name: "Driver Management", href: "/superadmin/driver-management", icon: Truck },
]

const systemSettings = [
  { name: "Payment Settings", href: "/superadmin/payment-settings", icon: CreditCard },
  { name: "POS Settings", href: "/superadmin/pos-settings", icon: Building },
  { name: "System Settings", href: "/superadmin/settings", icon: Settings },
]

export function SuperAdminSidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()
  const [userManagementOpen, setUserManagementOpen] = useState(true)
  const [systemSettingsOpen, setSystemSettingsOpen] = useState(false)

  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed top-14 left-0 z-40 w-60 h-[calc(100vh-3.5rem)] bg-gray-100 transform transition-transform duration-200 ease-in-out lg:translate-x-0 overflow-y-auto",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Mobile close button */}
          <div className="lg:hidden flex justify-end p-3">
            <Button variant="ghost" size="sm" onClick={onClose} className="text-gray-600 hover:bg-gray-200">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 px-3 pb-4">
            {/* Main Navigation */}
            <nav className="space-y-1">
              {navigation.map((item) => {
                const isActive =
                  pathname === item.href || (item.href !== "/superadmin" && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 text-sm rounded transition-colors",
                      isActive ? "bg-gray-800 text-white" : "text-gray-700 hover:bg-gray-200",
                    )}
                  >
                    <div className="flex items-center">
                      <item.icon className="mr-3 h-4 w-4" />
                      {item.name}
                    </div>
                    {item.badge && (
                      <span className="bg-gray-600 text-white text-xs px-1.5 py-0.5 rounded">{item.badge}</span>
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* User Management */}
            <div className="mt-6">
              <button
                onClick={() => setUserManagementOpen(!userManagementOpen)}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                {userManagementOpen ? (
                  <ChevronDown className="mr-2 h-4 w-4" />
                ) : (
                  <ChevronRight className="mr-2 h-4 w-4" />
                )}
                User Management
              </button>
              {userManagementOpen && (
                <div className="mt-1 space-y-1">
                  {userManagement.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center px-6 py-2 text-sm rounded transition-colors",
                          isActive ? "bg-gray-800 text-white" : "text-gray-700 hover:bg-gray-200",
                        )}
                      >
                        <item.icon className="mr-3 h-4 w-4" />
                        {item.name}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {/* System Settings */}
            <div className="mt-6">
              <button
                onClick={() => setSystemSettingsOpen(!systemSettingsOpen)}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                {systemSettingsOpen ? (
                  <ChevronDown className="mr-2 h-4 w-4" />
                ) : (
                  <ChevronRight className="mr-2 h-4 w-4" />
                )}
                System Settings
              </button>
              {systemSettingsOpen && (
                <div className="mt-1 space-y-1">
                  {systemSettings.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center px-6 py-2 text-sm rounded transition-colors",
                          isActive ? "bg-gray-800 text-white" : "text-gray-700 hover:bg-gray-200",
                        )}
                      >
                        <item.icon className="mr-3 h-4 w-4" />
                        {item.name}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
