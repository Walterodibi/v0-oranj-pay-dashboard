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
  Megaphone,
  Percent,
  FileText,
  TrendingUp,
  Globe,
  CreditCard,
  Settings,
  ChevronDown,
  ChevronRight,
  Shield,
  UserCog,
  Store,
  Truck,
  Gift,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navigation = [
  { name: "Home", href: "/superadmin", icon: Home },
  { name: "Analytics", href: "/superadmin/analytics", icon: BarChart3 },
  { name: "Orders", href: "/superadmin/orders", icon: ShoppingCart },
  { name: "Products", href: "/superadmin/products", icon: Package },
  { name: "Customers", href: "/superadmin/customers", icon: Users },
  { name: "Marketing", href: "/superadmin/marketing", icon: Megaphone },
  { name: "Discounts", href: "/superadmin/discounts", icon: Percent },
  { name: "Content", href: "/superadmin/content", icon: FileText },
  { name: "Reports", href: "/superadmin/reports", icon: TrendingUp },
]

const salesChannels = [
  { name: "Online Store", href: "/superadmin/online-store", icon: Globe },
  { name: "Point of Sale", href: "/superadmin/pos", icon: Store },
]

const apps = [
  { name: "Admin Management", href: "/superadmin/admin-management", icon: UserCog },
  { name: "Cashier Management", href: "/superadmin/cashier-management", icon: Shield },
  { name: "Store Management", href: "/superadmin/store-management", icon: Store },
  { name: "Driver Management", href: "/superadmin/driver-management", icon: Truck },
  { name: "Loyalty Programs", href: "/superadmin/loyalty", icon: Gift },
  { name: "Payment Gateway", href: "/superadmin/payments", icon: CreditCard },
]

export function SuperAdminSidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()
  const [salesChannelsOpen, setSalesChannelsOpen] = useState(true)
  const [appsOpen, setAppsOpen] = useState(true)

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
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      isActive ? "bg-gray-700 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white",
                    )}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Sales Channels */}
            <div className="mt-8">
              <button
                onClick={() => setSalesChannelsOpen(!salesChannelsOpen)}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {salesChannelsOpen ? (
                  <ChevronDown className="mr-2 h-4 w-4" />
                ) : (
                  <ChevronRight className="mr-2 h-4 w-4" />
                )}
                Sales channels
              </button>
              {salesChannelsOpen && (
                <div className="mt-1 space-y-1">
                  {salesChannels.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center px-6 py-2 text-sm font-medium rounded-md transition-colors",
                          isActive ? "bg-gray-700 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white",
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

            {/* Apps */}
            <div className="mt-8">
              <button
                onClick={() => setAppsOpen(!appsOpen)}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {appsOpen ? <ChevronDown className="mr-2 h-4 w-4" /> : <ChevronRight className="mr-2 h-4 w-4" />}
                Apps
              </button>
              {appsOpen && (
                <div className="mt-1 space-y-1">
                  {apps.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center px-6 py-2 text-sm font-medium rounded-md transition-colors",
                          isActive ? "bg-gray-700 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white",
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

          {/* Settings at bottom */}
          <div className="p-3 border-t border-gray-700">
            <Link
              href="/superadmin/settings"
              className={cn(
                "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                pathname === "/superadmin/settings"
                  ? "bg-gray-700 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white",
              )}
            >
              <Settings className="mr-3 h-5 w-5" />
              Settings
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
