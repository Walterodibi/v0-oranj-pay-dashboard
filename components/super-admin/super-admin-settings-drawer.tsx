"use client"

import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface SuperAdminSettingsDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function SuperAdminSettingsDrawer({ isOpen, onClose }: SuperAdminSettingsDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-25 z-40 transition-opacity duration-300" onClick={onClose} />
      )}

      {/* Drawer */}
      <div
        className={cn(
          "fixed right-0 top-14 h-[95vh] w-96 bg-[#f7f7f7] border-l border-[#e1e5e9] shadow-xl z-50 transition-transform duration-300 overflow-y-auto",
          isOpen ? "transform translate-x-0" : "transform translate-x-full",
        )}
      >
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
        <nav className="p-4 space-y-1">
          {[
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
          ].map((item) => (
            <button
              key={item}
              className="flex items-center gap-3 px-3 py-2 text-sm text-[#4b5563] hover:bg-[#f0f0f0] hover:text-[#1f2937] rounded-lg transition-colors w-full text-left"
            >
              <span>{item}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  )
}
