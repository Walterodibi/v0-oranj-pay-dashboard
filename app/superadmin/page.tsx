"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  Package,
  DollarSign,
  Store,
  AlertTriangle,
  Activity,
} from "lucide-react"
import { SuperAdminChart } from "@/components/superadmin/superadmin-chart"
import { SuperAdminBreakdown } from "@/components/superadmin/superadmin-breakdown"

export default function SuperAdminDashboard() {
  const metrics = [
    {
      title: "Total Revenue",
      value: "₦8,540,000",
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
      icon: Store,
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

  const alerts = [
    {
      id: 1,
      type: "warning",
      message: "Low stock alert: Coca-Cola at Main Store",
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "info",
      message: "New admin user registered: Michael Chen",
      time: "4 hours ago",
    },
    {
      id: 3,
      type: "error",
      message: "Payment gateway timeout at Branch Store",
      time: "6 hours ago",
    },
  ]

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-lg font-medium">Dashboard</h1>
          <p className="text-xs text-gray-600">Welcome back! Here's what's happening across all stores.</p>
        </div>
        <div className="flex gap-1.5">
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            <BarChart3 className="mr-1.5 h-3 w-3" />
            Analytics
          </Button>
          <Button size="sm" className="h-7 bg-gray-900 hover:bg-gray-800 text-white text-xs px-2">
            <Activity className="mr-1.5 h-3 w-3" />
            Live View
          </Button>
        </div>
      </div>

      {/* Analytics Banner */}
      <div className="grid grid-cols-3 gap-3 mb-3">
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">System performance</div>
          <div className="text-base font-semibold">98.5%</div>
          <div className="text-xs text-green-600">All systems operational</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Revenue by region</div>
          <div className="flex gap-3 text-xs">
            <span className="text-blue-600 border-b border-blue-600 pb-0.5">Lagos: 60%</span>
            <span className="text-green-600">Abuja: 25%</span>
            <span className="text-purple-600">Others: 15%</span>
          </div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Top performing stores</div>
          <div className="flex gap-3 text-xs">
            <span className="text-orange-600 border-b border-orange-600 pb-0.5">Main Store</span>
            <span className="text-gray-500">Branch Store</span>
            <span className="text-blue-600">Mall Kiosk</span>
          </div>
        </div>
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

      {/* Charts and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <SuperAdminChart />
        </div>

        {/* System Breakdown */}
        <div className="lg:col-span-1">
          <SuperAdminBreakdown />
        </div>
      </div>

      {/* Recent Activity and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-1.5 text-sm">
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
              System Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 ${
                      alert.type === "error" ? "bg-red-500" : alert.type === "warning" ? "bg-yellow-500" : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="text-xs font-medium">{alert.message}</div>
                    <div className="text-xs text-gray-500">{alert.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-1.5 text-sm">
              <Package className="h-4 w-4 text-blue-500" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="h-8 text-xs bg-transparent">
                Add Store
              </Button>
              <Button variant="outline" size="sm" className="h-8 text-xs bg-transparent">
                Add Admin
              </Button>
              <Button variant="outline" size="sm" className="h-8 text-xs bg-transparent">
                View Reports
              </Button>
              <Button variant="outline" size="sm" className="h-8 text-xs bg-transparent">
                System Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
