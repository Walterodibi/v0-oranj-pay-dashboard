"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  Package,
  DollarSign,
  RefreshCw,
  Maximize2,
  Calendar,
} from "lucide-react"
import { SuperAdminChart } from "@/components/superadmin/superadmin-chart"
import { SuperAdminBreakdown } from "@/components/superadmin/superadmin-breakdown"

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("today")
  const [compareDate, setCompareDate] = useState("14-aug-2025")

  const metrics = [
    {
      title: "Total Revenue",
      value: "₦2,450,000",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Active Stores",
      value: "24",
      change: "+8.3%",
      trend: "up",
      icon: Package,
      color: "text-blue-600",
    },
    {
      title: "Total Orders",
      value: "1,847",
      change: "+15.2%",
      trend: "up",
      icon: ShoppingCart,
      color: "text-purple-600",
    },
    {
      title: "Active Users",
      value: "892",
      change: "-2.1%",
      trend: "down",
      icon: Users,
      color: "text-orange-600",
    },
  ]

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <BarChart3 className="h-5 w-5" />
            <h1 className="text-lg font-medium">Analytics</h1>
          </div>
          <div className="flex items-center gap-1.5">
            <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
              <RefreshCw className="h-3 w-3 mr-1" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
              <Maximize2 className="h-3 w-3 mr-1" />
              Customize
            </Button>
          </div>
        </div>
      </div>

      {/* Analytics Banner - Consistent */}
      <div className="grid grid-cols-3 gap-3 mb-3">
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Revenue growth rate</div>
          <div className="text-base font-semibold">+12.5%</div>
          <div className="text-xs text-green-600">Compared to last month</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Performance by store type</div>
          <div className="flex gap-3 text-xs">
            <span className="text-blue-600 border-b border-blue-600 pb-0.5">Retail: 60%</span>
            <span className="text-green-600">Restaurant: 35%</span>
            <span className="text-purple-600">Pharmacy: 5%</span>
          </div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Top performing regions</div>
          <div className="flex gap-3 text-xs">
            <span className="text-orange-600 border-b border-orange-600 pb-0.5">Lagos</span>
            <span className="text-gray-500">Abuja</span>
            <span className="text-blue-600">Port Harcourt</span>
          </div>
        </div>
      </div>

      {/* Date Controls */}
      <div className="flex items-center gap-3 p-3 bg-white rounded border mb-3">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3 w-3 text-gray-500" />
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-24 h-7 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <span className="text-xs text-gray-500">Compare to:</span>
        <Select value={compareDate} onValueChange={setCompareDate}>
          <SelectTrigger className="w-32 h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="14-aug-2025">14 Aug 2025</SelectItem>
            <SelectItem value="13-aug-2025">13 Aug 2025</SelectItem>
            <SelectItem value="7-aug-2025">7 Aug 2025</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline" className="ml-1.5 text-xs px-1.5 py-0.5">
          ₦ NGN
        </Badge>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
        {metrics.map((metric, index) => (
          <Card key={index} className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1">
              <CardTitle className="text-xs font-medium text-gray-600">{metric.title}</CardTitle>
              <metric.icon className={`h-3 w-3 ${metric.color}`} />
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-base font-bold">{metric.value}</div>
              <div className="flex items-center text-xs text-gray-500 mt-0.5">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-2.5 w-2.5 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="h-2.5 w-2.5 text-red-500 mr-1" />
                )}
                <span className={metric.trend === "up" ? "text-green-600" : "text-red-600"}>{metric.change}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
                <div
                  className={`h-1 rounded-full ${metric.trend === "up" ? "bg-blue-500" : "bg-gray-400"}`}
                  style={{ width: "65%" }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <SuperAdminChart />
        </div>

        {/* Breakdown */}
        <div className="lg:col-span-1">
          <SuperAdminBreakdown />
        </div>
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-3">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Revenue by Store Type</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600">Retail Stores</span>
                <span className="text-xs font-medium">₦1,200,000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600">Restaurants</span>
                <span className="text-xs font-medium">₦850,000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600">Pharmacies</span>
                <span className="text-xs font-medium">₦400,000</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Transaction Value</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-xl font-bold">₦2,847</div>
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <TrendingUp className="h-2.5 w-2.5 text-green-500 mr-1" />
              <span className="text-green-600">+5.2%</span>
            </div>
            <div className="text-xs text-gray-400 mt-0.5">vs previous period</div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center">
                  <Package className="h-3 w-3 text-orange-600" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-medium">Coca Cola</div>
                  <div className="text-xs text-gray-500">₦45,000 revenue</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                  <Package className="h-3 w-3 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-medium">Chivita Juice</div>
                  <div className="text-xs text-gray-500">₦32,000 revenue</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
