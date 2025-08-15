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
  Warehouse,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navigation = [
  { name: "Dashboard", href: "/superadmin", icon: Home },
  { name: "Inventory", href: "/superadmin/inventory", icon: Warehouse },
  { name: "Orders", href: "/superadmin/transactions", icon: ShoppingCart, badge: "3" },
  { name: "Products", href: "/superadmin/products", icon: Package },
  { name: "Customers", href: "/superadmin/customers", icon: Users },
  { name: "Storefronts", href: "/superadmin/storefronts", icon: Store },
  { name: "Analytics", href: "/superadmin/analytics", icon: BarChart3 },
  { name: "Reports", href: "/superadmin/reports", icon: FileText },
]

const userManagement = [
  { name: "Admin Management", href: "/superadmin/admin-management", icon: UserCog },
  { name: "Cashier Management", href: "/superadmin/cashier-management", icon: Shield },
  { name: "Driver Management", href: "/superadmin/driver-management", icon: Truck },
]

const systemSettings = [
  { name: "Payment Settings", href: "/superadmin/payment-settings", icon: CreditCard },
  { name: "POS Settings", href: "/superadmin/pos-settings", icon: Building },
  { name: "Promotions", href: "/superadmin/promotions", icon: Tag },
  { name: "Loyalty Programs", href: "/superadmin/loyalty", icon: Gift },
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
          "fixed top-12 left-0 z-40 w-56 h-[calc(100vh-3rem)] bg-gray-100 transform transition-transform duration-200 ease-in-out lg:translate-x-0 overflow-y-auto",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Mobile close button */}
          <div className="lg:hidden flex justify-end p-2">
            <Button variant="ghost" size="sm" onClick={onClose} className="text-gray-600 hover:bg-gray-200 h-6 w-6 p-0">
              <X className="h-3 w-3" />
            </Button>
          </div>

          <div className="flex-1 px-2 pb-3 pt-2">
            {/* Main Navigation */}
            <nav className="space-y-0.5">
              {navigation.map((item) => {
                const isActive =
                  pathname === item.href || (item.href !== "/superadmin" && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-2.5 py-1.5 text-sm rounded-md transition-colors",
                      isActive
                        ? "bg-gray-800 text-white rounded-lg"
                        : "text-gray-700 hover:bg-gray-200 hover:rounded-lg",
                    )}
                  >
                    <div className="flex items-center">
                      <item.icon className="mr-2.5 h-3.5 w-3.5" />
                      {item.name}
                    </div>
                    {item.badge && (
                      <span className="bg-gray-600 text-white text-xs px-1.5 py-0.5 rounded-full">{item.badge}</span>
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* User Management */}
            <div className="mt-4">
              <button
                onClick={() => setUserManagementOpen(!userManagementOpen)}
                className="flex items-center w-full px-2.5 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                {userManagementOpen ? (
                  <ChevronDown className="mr-1.5 h-3 w-3" />
                ) : (
                  <ChevronRight className="mr-1.5 h-3 w-3" />
                )}
                User Management
              </button>
              {userManagementOpen && (
                <div className="mt-0.5 space-y-0.5">
                  {userManagement.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center px-5 py-1.5 text-sm rounded-md transition-colors",
                          isActive
                            ? "bg-gray-800 text-white rounded-lg"
                            : "text-gray-700 hover:bg-gray-200 hover:rounded-lg",
                        )}
                      >
                        <item.icon className="mr-2.5 h-3.5 w-3.5" />
                        {item.name}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {/* System Settings */}
            <div className="mt-4">
              <button
                onClick={() => setSystemSettingsOpen(!systemSettingsOpen)}
                className="flex items-center w-full px-2.5 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                {systemSettingsOpen ? (
                  <ChevronDown className="mr-1.5 h-3 w-3" />
                ) : (
                  <ChevronRight className="mr-1.5 h-3 w-3" />
                )}
                System Settings
              </button>
              {systemSettingsOpen && (
                <div className="mt-0.5 space-y-0.5">
                  {systemSettings.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center px-5 py-1.5 text-sm rounded-md transition-colors",
                          isActive
                            ? "bg-gray-800 text-white rounded-lg"
                            : "text-gray-700 hover:bg-gray-200 hover:rounded-lg",
                        )}
                      >
                        <item.icon className="mr-2.5 h-3.5 w-3.5" />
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
