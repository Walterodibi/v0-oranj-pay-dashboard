"use client"

import { Search, Bell } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function SuperAdminHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-800 border-b border-gray-700 h-14">
      <div className="flex items-center justify-between h-full px-4">
        <div className="flex items-center gap-4">
          <div className="text-white font-semibold">OranjPay</div>
          <div className="text-gray-400 text-sm">Summer '25</div>
        </div>

        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search"
              className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:bg-gray-600 focus:border-gray-500"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">CTRL K</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-700">
            <Bell className="h-4 w-4" />
          </Button>
          <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
            <span className="text-xs font-medium text-white">GB</span>
          </div>
          <span className="text-white text-sm">Gy Bloom</span>
        </div>
      </div>
    </header>
  )
}
