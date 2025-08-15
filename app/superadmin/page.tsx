"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, TrendingDown, ShoppingCart, Package, RefreshCw } from "lucide-react"

export default function SuperAdminDashboard() {
  const [dateRange, setDateRange] = useState("today")

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Home</h1>
        </div>
        <div className="flex items-center gap-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32 border-gray-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="text-sm font-medium text-gray-500">Total Revenue</div>
          <div className="text-2xl font-semibold text-gray-900 mt-1">₦2,450,000</div>
          <div className="flex items-center text-sm text-green-600 mt-1">
            <TrendingUp className="h-3 w-3 mr-1" />
            +12.5%
          </div>
        </div>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="text-sm font-medium text-gray-500">Active Stores</div>
          <div className="text-2xl font-semibold text-gray-900 mt-1">24</div>
          <div className="flex items-center text-sm text-green-600 mt-1">
            <TrendingUp className="h-3 w-3 mr-1" />
            +8.3%
          </div>
        </div>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="text-sm font-medium text-gray-500">Total Orders</div>
          <div className="text-2xl font-semibold text-gray-900 mt-1">1,847</div>
          <div className="flex items-center text-sm text-green-600 mt-1">
            <TrendingUp className="h-3 w-3 mr-1" />
            +15.2%
          </div>
        </div>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="text-sm font-medium text-gray-500">Active Users</div>
          <div className="text-2xl font-semibold text-gray-900 mt-1">892</div>
          <div className="flex items-center text-sm text-red-600 mt-1">
            <TrendingDown className="h-3 w-3 mr-1" />
            -2.1%
          </div>
        </div>
      </div>

      {/* Task Cards */}
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Get your first 10 sales</h3>
              <p className="text-sm text-gray-600 mt-1">
                Consider the opportunities presented below to get more visitors to your website, build trust with your
                customers, and start making sales.
              </p>
            </div>
            <div className="w-24 h-24 bg-green-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">2 of 6 tasks complete</div>
            <Button variant="outline" size="sm">
              Resume guide
            </Button>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: "33%" }} />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Setup guide</h3>
              <p className="text-sm text-gray-600 mt-1">
                Use this personalized guide to get your store up and running.
              </p>
            </div>
            <div className="w-24 h-24 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="h-8 w-8 text-orange-600" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">8 of 9 tasks complete</div>
            <Button variant="outline" size="sm">
              Resume guide
            </Button>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div className="bg-orange-500 h-2 rounded-full" style={{ width: "89%" }} />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Improve your conversion rate</h3>
              <p className="text-sm text-gray-600 mt-1">
                Increase the percentage of visitors who purchase something from your online store.
              </p>
            </div>
            <div className="w-24 h-24 bg-yellow-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">2 of 5 tasks complete</div>
            <Button variant="outline" size="sm">
              Resume guide
            </Button>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "40%" }} />
          </div>
        </div>
      </div>
    </div>
  )
}
