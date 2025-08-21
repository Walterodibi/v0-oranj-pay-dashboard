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
  UserCheck,
  Building,
  Shield,
  Database,
  Activity,
  FileText,
  Truck,
  MessageSquare,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/super-admin/dashboard", icon: Home },
  { name: "Orders", href: "/super-admin/orders", icon: ShoppingBag },
  { name: "Products", href: "/super-admin/products", icon: Package },
  { name: "Customers", href: "/super-admin/customers", icon: Users },
  { name: "Inventory", href: "/super-admin/inventory", icon: Database },
  { name: "Analytics", href: "/super-admin/analytics", icon: BarChart3 },
  { name: "Payments", href: "/super-admin/payments", icon: CreditCard },
  { name: "Stores", href: "/super-admin/stores", icon: Store },
  { name: "Staff", href: "/super-admin/staff", icon: UserCheck },
  { name: "Businesses", href: "/super-admin/businesses", icon: Building },
  { name: "System", href: "/super-admin/system", icon: Shield },
  { name: "Reports", href: "/super-admin/reports", icon: FileText },
  { name: "Logistics", href: "/super-admin/logistics", icon: Truck },
  { name: "Support", href: "/super-admin/support", icon: MessageSquare },
  { name: "Settings", href: "/super-admin/settings", icon: Settings },
]

const salesChannels = [{ name: "Online Store", href: "/super-admin/online-store", icon: Store }]

const apps = [
  { name: "Email", href: "/super-admin/email", icon: MessageSquare },
  { name: "Flow", href: "/super-admin/flow", icon: Activity },
  { name: "Help Center", href: "/super-admin/help", icon: HelpCircle },
]

export function SuperAdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                isActive ? "bg-gray-100 text-gray-900" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
              {item.name === "Orders" && (
                <span className="ml-auto bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded-full">3</span>
              )}
            </Link>
          )
        })}

        {/* Sales channels section */}
        <div className="pt-6">
          <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Sales channels</h3>
          <div className="mt-2 space-y-1">
            {salesChannels.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900"
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Apps section */}
        <div className="pt-6">
          <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Apps</h3>
          <div className="mt-2 space-y-1">
            {apps.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900"
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </div>
  )
}
