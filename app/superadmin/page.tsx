"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SuperAdminDashboard() {
  const [dateRange, setDateRange] = useState("Last 30 days")

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40 border-gray-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Last 30 days">Last 30 days</SelectItem>
              <SelectItem value="Today">Today</SelectItem>
              <SelectItem value="Yesterday">Yesterday</SelectItem>
              <SelectItem value="Last 7 days">Last 7 days</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-gray-600">All channels</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">0 live visitors</span>
          </div>
        </div>
        <div className="text-sm text-gray-600">Next payout: £0.00</div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-1">Sessions</div>
          <div className="text-2xl font-semibold">193</div>
          <div className="text-sm text-green-600">↗ 3%</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-1">Total sales</div>
          <div className="text-2xl font-semibold">CHF 0</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-1">Orders</div>
          <div className="text-2xl font-semibold">0</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-1">Conversion rate</div>
          <div className="text-2xl font-semibold">0%</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
      </div>

      {/* Task Cards */}
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">
                ✓
              </div>
              <span className="text-sm text-gray-600">2 of 6 tasks complete</span>
            </div>
            <div className="w-24 h-16 bg-gradient-to-r from-green-100 to-green-200 rounded-lg flex items-center justify-center">
              <div className="text-green-600 text-2xl">📊</div>
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Get your first 10 sales</h3>
          <p className="text-sm text-gray-600 mb-4">
            Consider the opportunities presented below to get more visitors to your website, build trust with your
            customers, and start making sales.
          </p>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Up next: Drive traffic with Pinterest</div>
            <Button variant="outline" size="sm" className="text-sm bg-transparent">
              Resume guide
            </Button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs">
                8
              </div>
              <span className="text-sm text-gray-600">8 of 9 tasks complete</span>
            </div>
            <div className="w-24 h-16 bg-gradient-to-r from-orange-100 to-orange-200 rounded-lg flex items-center justify-center">
              <div className="text-orange-600 text-2xl">🛠️</div>
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Setup guide</h3>
          <p className="text-sm text-gray-600 mb-4">Use this personalized guide to get your store up and running.</p>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Up next: Place a test order</div>
            <Button variant="outline" size="sm" className="text-sm bg-transparent">
              Resume guide
            </Button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs">
                2
              </div>
              <span className="text-sm text-gray-600">2 of 5 tasks complete</span>
            </div>
            <div className="w-24 h-16 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg flex items-center justify-center">
              <div className="text-yellow-600 text-2xl">📈</div>
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Improve your conversion rate</h3>
          <p className="text-sm text-gray-600 mb-4">
            Increase the percentage of visitors who purchase something from your online store.
          </p>
        </div>
      </div>
    </div>
  )
}
