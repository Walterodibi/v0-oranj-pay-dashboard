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

export default function SuperAdminDashboard() {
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
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6" />
            <h1 className="text-2xl font-semibold">Analytics</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Maximize2 className="h-4 w-4 mr-2" />
              Customize
            </Button>
          </div>
        </div>
      </div>

      {/* Date Controls */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-500" />
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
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
        <span className="text-sm text-gray-500">Compare to:</span>
        <Select value={compareDate} onValueChange={setCompareDate}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="14-aug-2025">14 Aug 2025</SelectItem>
            <SelectItem value="13-aug-2025">13 Aug 2025</SelectItem>
            <SelectItem value="7-aug-2025">7 Aug 2025</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline" className="ml-2">
          ₦ NGN
        </Badge>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{metric.title}</CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span className={metric.trend === "up" ? "text-green-600" : "text-red-600"}>{metric.change}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1 mt-3">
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Revenue by Store Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Retail Stores</span>
                <span className="font-medium">₦1,200,000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Restaurants</span>
                <span className="font-medium">₦850,000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Pharmacies</span>
                <span className="font-medium">₦400,000</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Average Transaction Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₦2,847</div>
            <div className="flex items-center text-sm text-gray-500 mt-2">
              <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-600">+5.2%</span>
            </div>
            <div className="text-xs text-gray-400 mt-1">vs previous period</div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                  <Package className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Coca Cola</div>
                  <div className="text-xs text-gray-500">₦45,000 revenue</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                  <Package className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Chivita Juice</div>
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
