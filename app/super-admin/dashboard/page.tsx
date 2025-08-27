"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  CheckCircle,
  RefreshCw,
  Wallet,
  Store,
  AlertTriangle,
  TrendingUp,
} from "lucide-react"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"

const kpiData = [
  { title: "Total Revenue", value: "₦45.2M", change: "+12.5%", trend: "up", icon: DollarSign },
  { title: "Active Merchants", value: "156", change: "+5", trend: "up", icon: Store },
  { title: "Wallet Balance", value: "₦8.5M", change: "Available", trend: "neutral", icon: Wallet },
  { title: "Success Rate", value: "98.7%", change: "+0.3%", trend: "up", icon: CheckCircle },
]

const recentActivity = [
  {
    time: "2 min ago",
    action: "New merchant approved",
    details: "TechHub Store completed KYC",
    type: "merchant",
  },
  {
    time: "15 min ago",
    action: "Large transaction",
    details: "₦450,000 payment processed",
    type: "payment",
  },
  {
    time: "1 hour ago",
    action: "Settlement completed",
    details: "₦2.2M sent to 12 merchants",
    type: "settlement",
  },
]

const criticalAlerts = [
  { message: "3 webhook failures detected", severity: "medium", count: 3 },
  { message: "High velocity on TechHub Store", severity: "low", count: 1 },
]

export default function SuperAdminDashboard() {
  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-white border-b border-gray-200">
        <div className="px-8 py-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
              <p className="text-gray-600">Welcome back! Here's what's happening with your platform.</p>
            </div>

            <div className="flex items-center gap-4">
              <Select defaultValue="7d">
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 py-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiData.map((kpi, index) => (
            <Card key={index} className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <kpi.icon className="h-5 w-5 text-gray-600" />
                  </div>
                  {kpi.trend === "up" && <ArrowUpRight className="h-4 w-4 text-green-600" />}
                  {kpi.trend === "down" && <ArrowDownRight className="h-4 w-4 text-red-600" />}
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                  {kpi.change !== "Available" && kpi.change !== "Current" && (
                    <p className={`text-sm font-medium ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {kpi.change} from last period
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="bg-white border-0 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Revenue Trends</CardTitle>
                <p className="text-sm text-gray-600">Sessions and sales performance over time</p>
              </CardHeader>
              <CardContent className="pt-0">
                <ChartAreaInteractive />
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                  <div className="p-1.5 bg-blue-100 rounded-full mt-0.5">
                    <TrendingUp className="h-3 w-3 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-600 mt-1">{activity.details}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}

              <Button variant="ghost" className="w-full mt-4 text-sm">
                View all activity
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-white border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Quick Actions</CardTitle>
              <p className="text-sm text-gray-600">Common administrative tasks</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                  <Store className="h-5 w-5" />
                  <span className="text-sm">Approve Merchants</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                  <Wallet className="h-5 w-5" />
                  <span className="text-sm">Process Payouts</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm">Review KYC</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                  <RefreshCw className="h-5 w-5" />
                  <span className="text-sm">System Health</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">System Alerts</CardTitle>
              <p className="text-sm text-gray-600">Issues requiring attention</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {criticalAlerts.length > 0 ? (
                <>
                  {criticalAlerts.map((alert, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-l-4 ${
                        alert.severity === "high"
                          ? "bg-red-50 border-red-400"
                          : alert.severity === "medium"
                            ? "bg-yellow-50 border-yellow-400"
                            : "bg-blue-50 border-blue-400"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <AlertTriangle
                          className={`h-5 w-5 mt-0.5 ${
                            alert.severity === "high"
                              ? "text-red-600"
                              : alert.severity === "medium"
                                ? "text-yellow-600"
                                : "text-blue-600"
                          }`}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="secondary" className="text-xs">
                              {alert.severity} priority
                            </Badge>
                            {alert.count > 1 && (
                              <Badge variant="outline" className="text-xs">
                                {alert.count} items
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-sm">
                    View all alerts
                  </Button>
                </>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <p className="text-sm font-medium text-gray-900">All systems operational</p>
                  <p className="text-xs text-gray-600 mt-1">No critical alerts at this time</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
