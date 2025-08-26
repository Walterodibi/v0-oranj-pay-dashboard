"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  ShoppingBag,
  BarChart3,
  Settings,
  Store,
  FileText,
  Wallet,
  ClipboardList,
  UserCheck,
  Shield,
  Database,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  Truck,
  Percent,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

const mainNavigation = [{ name: "Dashboard", href: "/super-admin/dashboard", icon: Home }]

const businessManagement = [
  { name: "Merchants", href: "/super-admin/merchants", icon: Store },
  { name: "Users & Roles", href: "/super-admin/users-roles", icon: UserCheck },
]

const paymentsOrders = [
  { name: "Orders", href: "/super-admin/orders", icon: ShoppingBag, badge: "3" },
  { name: "Wallet & Payouts", href: "/super-admin/wallet-payouts", icon: Wallet },
  { name: "Discounts & Delivery", href: "/super-admin/discounts-delivery", icon: Percent },
]

const analyticsReports = [
  { name: "Sales Reports", href: "/super-admin/sales-reports", icon: TrendingUp },
  { name: "Wallet & Payout Reports", href: "/super-admin/wallet-reports", icon: BarChart3 },
  { name: "Delivery Cost Reports", href: "/super-admin/delivery-reports", icon: Truck },
  { name: "Custom Export Builder", href: "/super-admin/export-builder", icon: FileText },
  { name: "Scheduled Reports", href: "/super-admin/scheduled-reports", icon: ClipboardList },
]

const riskCompliance = [
  { name: "Suspicious Activity Alerts", href: "/super-admin/suspicious-activity", icon: AlertTriangle },
  { name: "Blacklists", href: "/super-admin/blacklists", icon: Shield },
  { name: "KYC / AML Review", href: "/super-admin/kyc-aml", icon: UserCheck },
  { name: "Settlement Holds", href: "/super-admin/settlement-holds", icon: RefreshCw },
]

const logsSupport = [
  { name: "Logs & Audit", href: "/super-admin/logs-audit", icon: Database },
  { name: "Support Tools", href: "/super-admin/support-tools", icon: HelpCircle },
]

interface SuperAdminSidebarProps {
  onSettingsClick: () => void
}

export function SuperAdminSidebar({ onSettingsClick }: SuperAdminSidebarProps) {
  const pathname = usePathname()

  const renderNavSection = (title: string, items: any[]) => (
    <div className="pt-6">
      <div className="flex items-center justify-between px-3 mb-3">
        <h3 className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider truncate">{title}</h3>
      </div>
      <div className="space-y-1">
        {items.map((item) => {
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
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <span className="flex-1 truncate">{item.name}</span>
              {item.badge && (
                <span className="bg-[#d1d5db] text-[#374151] text-xs px-2 py-0.5 rounded-full font-medium min-w-[20px] text-center flex-shrink-0">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )

  return (
    <div className="w-64 bg-[#f7f7f7] border-r border-[#e1e5e9] flex flex-col fixed left-0 top-14 h-[calc(100vh-56px)] z-10">
      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {/* Main Navigation */}
        {mainNavigation.map((item) => {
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
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <span className="flex-1 truncate">{item.name}</span>
            </Link>
          )
        })}

        {renderNavSection("Business Management", businessManagement)}
        {renderNavSection("Payments & Orders", paymentsOrders)}
        {renderNavSection("Analytics & Reports", analyticsReports)}
        {renderNavSection("Risk & Compliance", riskCompliance)}
        {renderNavSection("Logs & Support", logsSupport)}
      </nav>

      {/* Settings at bottom */}
      <div className="border-t border-[#e1e5e9] p-3 flex-shrink-0 bg-[#f7f7f7]">
        <button
          onClick={onSettingsClick}
          className={cn(
            "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors w-full text-left",
            "text-[#4b5563] hover:bg-[#f0f0f0] hover:text-[#1f2937]",
          )}
        >
          <Settings className="h-4 w-4 flex-shrink-0" />
          <span className="truncate">Settings</span>
        </button>
      </div>
    </div>
  )
}
