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
  Wallet,
  Gift,
  ClipboardList,
  UserCheck,
  Shield,
  Database,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/super-admin/dashboard", icon: Home },
  { name: "Orders", href: "/super-admin/orders", icon: ShoppingBag, badge: "3" },
  { name: "Products", href: "/super-admin/products", icon: Package },
  { name: "Customers", href: "/super-admin/customers", icon: Users },
  { name: "Inventory", href: "/super-admin/inventory", icon: ClipboardList },
  { name: "Analytics", href: "/super-admin/analytics", icon: BarChart3 },
  { name: "Marketing", href: "/super-admin/marketing", icon: Activity },
  { name: "Discounts", href: "/super-admin/discounts", icon: CreditCard },
  { name: "Content", href: "/super-admin/content", icon: FileText },
]

const businessManagement = [
  { name: "Storefronts", href: "/super-admin/storefronts", icon: Store },
  { name: "Point of Sale", href: "/super-admin/pos", icon: Wallet },
  { name: "Payment Methods", href: "/super-admin/payments", icon: CreditCard },
  { name: "Loyalty Programs", href: "/super-admin/loyalty", icon: Gift },
]

const systemManagement = [
  { name: "User Management", href: "/super-admin/users", icon: UserCheck },
  { name: "System Logs", href: "/super-admin/logs", icon: Database },
  { name: "Security", href: "/super-admin/security", icon: Shield },
  { name: "Integrations", href: "/super-admin/integrations", icon: Building },
]

interface SuperAdminSidebarProps {
  onSettingsClick: () => void
}

export function SuperAdminSidebar({ onSettingsClick }: SuperAdminSidebarProps) {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-[#f7f7f7] border-r border-[#e1e5e9] flex flex-col fixed left-0 top-14 h-[calc(100vh-56px)] overflow-y-auto z-10">
      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors relative",
                isActive
                  ? "bg-[#e8e8e8] text-[#1f2937] font-semibold"
                  : "text-[#4b5563] hover:bg-[#f0f0f0] hover:text-[#1f2937]",
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span className="flex-1 truncate">{item.name}</span>
              {item.badge && (
                <span className="bg-[#d1d5db] text-[#374151] text-xs px-2 py-0.5 rounded-full font-medium min-w-[20px] text-center flex-shrink-0">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}

        {/* Business Management section */}
        <div className="pt-8">
          <div className="flex items-center justify-between px-3 mb-3">
            <h3 className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider truncate">
              Business Management
            </h3>
          </div>
          <div className="space-y-1">
            {businessManagement.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-[#e8e8e8] text-[#1f2937] font-semibold"
                      : "text-[#4b5563] hover:bg-[#f0f0f0] hover:text-[#1f2937]",
                  )}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <span className="truncate">{item.name}</span>
                </Link>
              )
            })}
          </div>
        </div>

        {/* System Management section */}
        <div className="pt-8">
          <div className="flex items-center justify-between px-3 mb-3">
            <h3 className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider truncate">
              System Management
            </h3>
          </div>
          <div className="space-y-1">
            {systemManagement.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-[#e8e8e8] text-[#1f2937] font-semibold"
                      : "text-[#4b5563] hover:bg-[#f0f0f0] hover:text-[#1f2937]",
                  )}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <span className="truncate">{item.name}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Settings at bottom */}
      <div className="border-t border-[#e1e5e9] p-3 flex-shrink-0 sticky bottom-0 bg-[#f7f7f7]">
        <button
          onClick={onSettingsClick}
          className={cn(
            "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors w-full text-left",
            "text-[#4b5563] hover:bg-[#f0f0f0] hover:text-[#1f2937]",
          )}
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          <span className="truncate">Settings</span>
        </button>
      </div>
    </div>
  )
}
