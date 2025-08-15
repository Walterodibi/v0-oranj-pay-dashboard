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
  FileText,
  Warehouse,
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
  { name: "Analytics", href: "/superadmin/analytics", icon: BarChart3 },
  { name: "Transactions", href: "/superadmin/transactions", icon: ShoppingCart },
  { name: "Products", href: "/superadmin/products", icon: Package },
  { name: "Inventory", href: "/superadmin/inventory", icon: Warehouse },
  { name: "Customers", href: "/superadmin/customers", icon: Users },
  { name: "Storefronts", href: "/superadmin/storefronts", icon: Store },
  { name: "Promotions", href: "/superadmin/promotions", icon: Tag },
  { name: "Loyalty Programs", href: "/superadmin/loyalty", icon: Gift },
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
  { name: "System Settings", href: "/superadmin/settings", icon: Settings },
]

export function SuperAdminSidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()
  const [userManagementOpen, setUserManagementOpen] = useState(true)
  const [systemSettingsOpen, setSystemSettingsOpen] = useState(true)

  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed top-14 left-0 z-40 w-64 h-[calc(100vh-3.5rem)] bg-gray-800 border-r border-gray-700 transform transition-transform duration-200 ease-in-out lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Mobile close button */}
          <div className="lg:hidden flex justify-end p-4">
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-gray-700">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4">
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
                      "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      isActive ? "bg-orange-500 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white",
                    )}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* User Management */}
            <div className="mt-8">
              <button
                onClick={() => setUserManagementOpen(!userManagementOpen)}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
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
                          "flex items-center px-6 py-2 text-sm font-medium rounded-md transition-colors",
                          isActive ? "bg-orange-500 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white",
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
            <div className="mt-8">
              <button
                onClick={() => setSystemSettingsOpen(!systemSettingsOpen)}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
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
                          "flex items-center px-6 py-2 text-sm font-medium rounded-md transition-colors",
                          isActive ? "bg-orange-500 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white",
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
