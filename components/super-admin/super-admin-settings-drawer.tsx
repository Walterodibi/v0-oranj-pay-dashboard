"use client"

import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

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

  const settingsItems = [
    "General",
    "Plan",
    "Billing",
    "Users",
    "Payments",
    "Checkout",
    "Customer accounts",
    "Shipping and delivery",
    "Taxes and duties",
    "Locations",
    "Apps and sales channels",
    "Domains",
    "Customer events",
    "Notifications",
    "Metafields and metaobjects",
    "Languages",
    "Customer privacy",
    "Policies",
  ]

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
      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-25 z-40 transition-opacity duration-300" onClick={onClose} />
      )}

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 h-[95vh] bg-white border-t border-[#e1e5e9] shadow-xl z-50 transition-transform duration-300 flex",
          isOpen ? "transform translate-y-0" : "transform translate-y-full",
        )}
      >
        {/* Left Sidebar */}
        <div className="w-80 bg-[#f7f7f7] border-r border-[#e1e5e9] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#e1e5e9] bg-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#06b6d4] rounded-full flex items-center justify-center text-white text-sm font-semibold">
                OP
              </div>
              <div>
                <h2 className="font-semibold text-[#1f2937]">OranjPay</h2>
                <p className="text-sm text-[#6b7280]">oranjpay.com</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-[#f3f4f6] rounded-md transition-colors">
              <X className="h-5 w-5 text-[#6b7280]" />
            </button>
          </div>

          {/* Search */}
          <div className="p-4 border-b border-[#e1e5e9]">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-transparent"
              />
            </div>
          </div>

          {/* Settings Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {settingsItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveSection(item)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors w-full text-left",
                  activeSection === item
                    ? "bg-white text-[#1f2937] shadow-sm"
                    : "text-[#4b5563] hover:bg-[#f0f0f0] hover:text-[#1f2937]",
                )}
              >
                <span>{item}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 bg-[#fafafa] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-[#e1e5e9] px-6 py-4 z-10">
            <h1 className="text-xl font-semibold text-[#1f2937] flex items-center gap-2">
              <span>⚙️</span>
              {activeSection}
            </h1>
          </div>
          {renderContent()}
        </div>
      </div>
    </>
  )
}
