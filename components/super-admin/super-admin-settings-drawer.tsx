"use client"

import {
  X,
  Settings,
  CreditCard,
  Users,
  ShoppingCart,
  Truck,
  Calculator,
  MapPin,
  Puzzle,
  Globe,
  Bell,
  Database,
  Languages,
  Shield,
  FileText,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

interface SuperAdminSettingsDrawerProps {
  isOpen: boolean
  onClose: () => void
}

const GeneralSettings = () => (
  <div className="p-6 space-y-6">
    <div>
      <h2 className="text-lg font-semibold text-[#1f2937] mb-4">Store details</h2>
      <div className="bg-white rounded-lg border border-[#e1e5e9] p-4 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#06b6d4] rounded-full flex items-center justify-center text-white text-sm font-semibold">
            OP
          </div>
          <div>
            <p className="font-medium text-[#1f2937]">OranjPay</p>
            <p className="text-sm text-[#6b7280]">admin@oranjpay.com • No phone number</p>
          </div>
        </div>
        <div className="pt-2">
          <p className="text-sm font-medium text-[#1f2937] mb-1">Billing address</p>
          <p className="text-sm text-[#6b7280]">Lagos, Victoria Island, Nigeria</p>
        </div>
      </div>
    </div>

    <div>
      <h2 className="text-lg font-semibold text-[#1f2937] mb-4">Store defaults</h2>
      <div className="bg-white rounded-lg border border-[#e1e5e9] p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-[#1f2937]">Currency display</p>
            <p className="text-sm text-[#6b7280]">To manage the currencies customers see, go to Markets</p>
          </div>
          <span className="text-sm text-[#6b7280]">Nigerian Naira (NGN ₦)</span>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-[#1f2937] mb-1">Backup Region</label>
            <select className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4]">
              <option>Nigeria</option>
            </select>
            <p className="text-xs text-[#6b7280] mt-1">Determines settings for customers outside of your markets.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#1f2937] mb-1">Unit system</label>
              <select className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4]">
                <option>Metric system</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1f2937] mb-1">Default weight unit</label>
              <select className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4]">
                <option>Kilogram (kg)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1f2937] mb-1">Time zone</label>
            <select className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4]">
              <option>(GMT+01:00) West Central Africa</option>
            </select>
            <p className="text-xs text-[#6b7280] mt-1">Sets the time for when orders and analytics are recorded</p>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const PlanSettings = () => (
  <div className="p-6">
    <h2 className="text-lg font-semibold text-[#1f2937] mb-4">Plan</h2>
    <div className="bg-white rounded-lg border border-[#e1e5e9] p-4">
      <p className="text-[#6b7280]">Plan settings and subscription management</p>
    </div>
  </div>
)

const UsersSettings = () => (
  <div className="p-6">
    <h2 className="text-lg font-semibold text-[#1f2937] mb-4">Users</h2>
    <div className="bg-white rounded-lg border border-[#e1e5e9] p-4">
      <p className="text-[#6b7280]">User management and permissions</p>
    </div>
  </div>
)

export function SuperAdminSettingsDrawer({ isOpen, onClose }: SuperAdminSettingsDrawerProps) {
  const [activeSection, setActiveSection] = useState("General")
  const [searchQuery, setSearchQuery] = useState("")
  const { user } = useAuth()

  const settingsItems = [
    { name: "General", icon: Settings },
    { name: "Plan", icon: CreditCard },
    { name: "Billing", icon: CreditCard },
    { name: "Users", icon: Users },
    { name: "Payments", icon: CreditCard },
    { name: "Checkout", icon: ShoppingCart },
    { name: "Customer accounts", icon: Users },
    { name: "Shipping and delivery", icon: Truck },
    { name: "Taxes and duties", icon: Calculator },
    { name: "Locations", icon: MapPin },
    { name: "Apps and sales channels", icon: Puzzle },
    { name: "Domains", icon: Globe },
    { name: "Customer events", icon: Bell },
    { name: "Notifications", icon: Bell },
    { name: "Metafields and metaobjects", icon: Database },
    { name: "Languages", icon: Languages },
    { name: "Customer privacy", icon: Shield },
    { name: "Policies", icon: FileText },
  ]

  const filteredItems = settingsItems.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const renderContent = () => {
    switch (activeSection) {
      case "General":
        return <GeneralSettings />
      case "Plan":
        return <PlanSettings />
      case "Users":
        return <UsersSettings />
      default:
        return (
          <div className="p-6">
            <h2 className="text-lg font-semibold text-[#1f2937] mb-4">{activeSection}</h2>
            <div className="bg-white rounded-lg border border-[#e1e5e9] p-4">
              <p className="text-[#6b7280]">{activeSection} settings coming soon</p>
            </div>
          </div>
        )
    }
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-40 transition-all duration-300"
          onClick={onClose}
          style={{
            transform: isOpen ? "scale(0.95)" : "scale(1)",
          }}
        />
      )}

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 h-[80vh] bg-white border-t border-[#e1e5e9] shadow-xl z-50 transition-all duration-300 flex rounded-t-lg",
          isOpen ? "transform translate-y-0" : "transform translate-y-full",
        )}
        style={{
          transform: isOpen ? "translateY(0) scale(1)" : "translateY(100%) scale(1)",
        }}
      >
        <div className="w-80 bg-[#f7f7f7] border-r border-[#e1e5e9] flex flex-col rounded-tl-lg">
          <div className="flex items-center justify-between p-4 border-b border-[#e1e5e9] bg-white rounded-tl-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#06b6d4] rounded-full flex items-center justify-center text-white text-sm font-semibold">
                {user?.name?.charAt(0) || "OP"}
              </div>
              <div>
                <h2 className="font-semibold text-[#1f2937]">{user?.name || "OranjPay"}</h2>
                <p className="text-sm text-[#6b7280]">oranjpay.com</p>
              </div>
            </div>
          </div>

          <div className="p-4 border-b border-[#e1e5e9]">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-transparent"
              />
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {filteredItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveSection(item.name)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors w-full text-left",
                    activeSection === item.name
                      ? "bg-white text-[#1f2937] shadow-sm"
                      : "text-[#4b5563] hover:bg-[#f0f0f0] hover:text-[#1f2937]",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="flex-1 bg-[#fafafa] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-[#e1e5e9] px-6 py-4 z-10 flex items-center justify-between">
            <h1 className="text-xl font-semibold text-[#1f2937] flex items-center gap-2">
              <Settings className="h-5 w-5" />
              {activeSection}
            </h1>
            <button onClick={onClose} className="p-1 hover:bg-[#f3f4f6] rounded-md transition-colors">
              <X className="h-5 w-5 text-[#6b7280]" />
            </button>
          </div>
          {renderContent()}
        </div>
      </div>
    </>
  )
}
