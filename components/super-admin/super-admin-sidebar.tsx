"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  ShoppingBag,
  Users,
  Package,
  BarChart3,
  Settings,
  CreditCard,
  Store,
  Building,
  Activity,
  FileText,
  MessageSquare,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/super-admin/dashboard", icon: Home },
  { name: "Orders", href: "/super-admin/orders", icon: ShoppingBag, badge: "3" },
  { name: "Products", href: "/super-admin/products", icon: Package },
  { name: "Customers", href: "/super-admin/customers", icon: Users },
  { name: "Analytics", href: "/super-admin/analytics", icon: BarChart3 },
  { name: "Marketing", href: "/super-admin/marketing", icon: Activity },
  { name: "Discounts", href: "/super-admin/discounts", icon: CreditCard },
  { name: "Content", href: "/super-admin/content", icon: FileText },
  { name: "Markets", href: "/super-admin/markets", icon: Building },
]

const salesChannels = [{ name: "Online Store", href: "/super-admin/online-store", icon: Store }]

const apps = [
  { name: "Email", href: "/super-admin/email", icon: MessageSquare },
  { name: "Flow", href: "/super-admin/flow", icon: Activity },
  { name: "Air Product Reviews", href: "/super-admin/reviews", icon: HelpCircle },
  { name: "Chatway Live Chat FAQ W...", href: "/super-admin/chat", icon: MessageSquare },
]

export function SuperAdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-60 bg-[#f7f7f7] border-r border-gray-200 flex flex-col h-full">
      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-0">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded transition-colors relative",
                isActive
                  ? "bg-[#f0f0f0] text-gray-900 font-semibold"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span className="flex-1">{item.name}</span>
              {item.badge && (
                <span className="bg-gray-200 text-gray-700 text-xs px-1.5 py-0.5 rounded-full font-medium">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}

        {/* Sales channels section */}
        <div className="pt-6">
          <div className="flex items-center justify-between px-3 mb-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Sales channels</h3>
          </div>
          <div className="space-y-0">
            {salesChannels.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded hover:bg-gray-100 hover:text-gray-900"
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Apps section */}
        <div className="pt-6">
          <div className="flex items-center justify-between px-3 mb-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Apps</h3>
          </div>
          <div className="space-y-0">
            {apps.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded hover:bg-gray-100 hover:text-gray-900"
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                <span className="truncate">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Settings at bottom */}
      <div className="border-t border-gray-200 p-2">
        <Link
          href="/super-admin/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded transition-colors",
            pathname === "/super-admin/settings"
              ? "bg-[#f0f0f0] text-gray-900 font-semibold"
              : "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
          )}
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          Settings
        </Link>
      </div>
    </div>
  )
}
