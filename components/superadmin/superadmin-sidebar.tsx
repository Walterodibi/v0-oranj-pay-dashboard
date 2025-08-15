"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Home,
  ShoppingCart,
  Package,
  Users,
  Store,
  Settings,
  Gift,
  FileText,
  Warehouse,
  Tag,
  BarChart3,
} from "lucide-react"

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

const salesChannels = [{ name: "Online Store", href: "/superadmin/online-store", icon: Store }]

const apps = [
  { name: "Email", href: "/superadmin/email", icon: FileText },
  { name: "Flow", href: "/superadmin/flow", icon: Warehouse },
]

export function SuperAdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="fixed top-14 left-0 w-64 h-[calc(100vh-3.5rem)] bg-gray-100 border-r border-gray-200 overflow-y-auto">
      <div className="p-3">
        {/* Main Navigation */}
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/superadmin" && pathname.startsWith(item.href))
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors",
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

        {/* Sales Channels */}
        <div className="mt-8">
          <h3 className="px-3 text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Sales channels</h3>
          <nav className="space-y-1">
            {salesChannels.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm rounded-md transition-colors",
                    isActive ? "bg-gray-800 text-white" : "text-gray-700 hover:bg-gray-200",
                  )}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Apps */}
        <div className="mt-8">
          <h3 className="px-3 text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Apps</h3>
          <nav className="space-y-1">
            {apps.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm rounded-md transition-colors",
                    isActive ? "bg-gray-800 text-white" : "text-gray-700 hover:bg-gray-200",
                  )}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Settings */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <Link
            href="/superadmin/settings"
            className={cn(
              "flex items-center px-3 py-2 text-sm rounded-md transition-colors",
              pathname === "/superadmin/settings" ? "bg-gray-800 text-white" : "text-gray-700 hover:bg-gray-200",
            )}
          >
            <Settings className="mr-3 h-4 w-4" />
            Settings
          </Link>
        </div>
      </div>
    </div>
  )
}
