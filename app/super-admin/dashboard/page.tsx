"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowUpRight,
  ArrowDownRight,
  Users,
  CreditCard,
  RefreshCw,
  Wallet,
  Store,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Package,
  Zap,
  Wifi,
} from "lucide-react"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const kpiData = [
  { title: "Gross Sales", value: "₦45,234,567", change: "+12.5%", trend: "up", icon: DollarSign },
  { title: "Successful Payments", value: "2,847", change: "+8.3%", trend: "up", icon: CheckCircle },
  { title: "Refunds", value: "₦234,567", change: "-2.1%", trend: "down", icon: RefreshCw },
  { title: "Payouts Sent", value: "₦42,567,890", change: "+15.2%", trend: "up", icon: Wallet },
  { title: "Wallet Balance", value: "₦8,456,789", change: "Current", trend: "neutral", icon: CreditCard },
  { title: "Active Merchants", value: "156", change: "+5", trend: "up", icon: Store },
]

const paymentMixData = [
  { name: "QR Code", value: 45, color: "#3b82f6" },
  { name: "Virtual Account", value: 30, color: "#10b981" },
  { name: "Card", value: 20, color: "#f59e0b" },
  { name: "Cash", value: 5, color: "#ef4444" },
]

const topMerchants = [
  { name: "TechHub Store", orders: 234, sales: "₦2,345,678", refunds: "₦23,456", payouts: "₦2,200,000" },
  { name: "Fashion Central", orders: 189, sales: "₦1,876,543", refunds: "₦18,765", payouts: "₦1,750,000" },
  { name: "Food Palace", orders: 156, sales: "₦1,234,567", refunds: "₦12,345", payouts: "₦1,150,000" },
  { name: "Electronics Hub", orders: 134, sales: "₦987,654", refunds: "₦9,876", payouts: "₦920,000" },
  { name: "Beauty Corner", orders: 98, sales: "₦765,432", refunds: "₦7,654", payouts: "₦710,000" },
]

const recentOrders = [
  {
    time: "2 min ago",
    orderId: "#ORD-2024-001",
    merchant: "TechHub Store",
    customer: "John Doe",
    method: "QR",
    total: "₦45,000",
    status: "completed",
  },
  {
    time: "5 min ago",
    orderId: "#ORD-2024-002",
    merchant: "Fashion Central",
    customer: "Jane Smith",
    method: "Card",
    total: "₦23,500",
    status: "pending",
  },
  {
    time: "8 min ago",
    orderId: "#ORD-2024-003",
    merchant: "Food Palace",
    customer: "Mike Johnson",
    method: "Virtual Account",
    total: "₦12,800",
    status: "completed",
  },
  {
    time: "12 min ago",
    orderId: "#ORD-2024-004",
    merchant: "Electronics Hub",
    customer: "Sarah Wilson",
    method: "QR",
    total: "₦67,200",
    status: "processing",
  },
]

const riskAlerts = [
  { type: "velocity", message: "High transaction velocity detected for TechHub Store", severity: "medium" },
  { type: "chargeback", message: "Chargeback deadline approaching for Order #ORD-2024-001", severity: "high" },
  { type: "webhook", message: "3 webhook failures in the last hour", severity: "low" },
]

const upcomingSettlements = [
  { merchant: "TechHub Store", amount: "₦2,200,000", date: "Today", status: "pending" },
  { merchant: "Fashion Central", amount: "₦1,750,000", date: "Tomorrow", status: "scheduled" },
  { merchant: "Food Palace", amount: "₦1,150,000", date: "Dec 25", status: "scheduled" },
]

const activeDiscounts = [
  { code: "NEWYEAR25", scope: "Global", type: "25% off", ends: "Jan 31", redemptions: 65 },
  { code: "TECH50", scope: "TechHub Store", type: "₦50 off", ends: "Dec 31", redemptions: 23 },
  { code: "FASHION20", scope: "Fashion Central", type: "20% off", ends: "Jan 15", redemptions: 89 },
]

export default function SuperAdminDashboard() {
  return (
    <div className="bg-white min-h-full">
      <div className="px-4 py-4 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-600">Monitor your platform performance and manage operations</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Select defaultValue="7d">
              <SelectTrigger className="w-[140px] h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all">
              <SelectTrigger className="w-[160px] h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All merchants</SelectItem>
                <SelectItem value="techhub">TechHub Store</SelectItem>
                <SelectItem value="fashion">Fashion Central</SelectItem>
                <SelectItem value="food">Food Palace</SelectItem>
              </SelectContent>
            </Select>

            <Button size="sm" variant="outline" className="h-9 bg-transparent">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpiData.map((kpi, index) => (
            <Card key={index} className="bg-white border border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <kpi.icon className="h-4 w-4 text-gray-500" />
                  {kpi.trend === "up" && <ArrowUpRight className="h-3 w-3 text-green-600" />}
                  {kpi.trend === "down" && <ArrowDownRight className="h-3 w-3 text-red-600" />}
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</div>
                <div className="text-xs text-gray-600">{kpi.title}</div>
                {kpi.change !== "Current" && (
                  <div className={`text-xs font-medium mt-1 ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {kpi.change}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ChartAreaInteractive />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={paymentMixData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {paymentMixData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {paymentMixData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-gray-600">{item.name}</span>
                    <span className="text-xs font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top Merchants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topMerchants.map((merchant, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{merchant.name}</div>
                      <div className="text-xs text-gray-600">{merchant.orders} orders</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-sm">{merchant.sales}</div>
                      <div className="text-xs text-gray-600">Refunds: {merchant.refunds}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Settlement & Wallet</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-sm font-medium text-blue-900">Superadmin Wallet</div>
                <div className="text-2xl font-bold text-blue-900">₦8,456,789</div>
                <div className="text-xs text-blue-700">Pending inflows: ₦2,345,678</div>
              </div>

              <div>
                <div className="text-sm font-medium mb-2">Upcoming Settlements</div>
                <div className="space-y-2">
                  {upcomingSettlements.map((settlement, index) => (
                    <div key={index} className="flex items-center justify-between text-xs">
                      <span>{settlement.merchant}</span>
                      <span className="font-medium">{settlement.amount}</span>
                      <Badge variant={settlement.status === "pending" ? "destructive" : "secondary"}>
                        {settlement.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full" size="sm">
                Run Payouts
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOrders.map((order, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{order.orderId}</div>
                      <div className="text-xs text-gray-600">
                        {order.merchant} • {order.customer}
                      </div>
                      <div className="text-xs text-gray-500">{order.time}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-sm">{order.total}</div>
                      <Badge
                        variant={
                          order.status === "completed"
                            ? "default"
                            : order.status === "pending"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent" size="sm">
                View All Orders
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Risk & Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {riskAlerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border-l-4 ${
                      alert.severity === "high"
                        ? "bg-red-50 border-red-400"
                        : alert.severity === "medium"
                          ? "bg-yellow-50 border-yellow-400"
                          : "bg-blue-50 border-blue-400"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle
                        className={`h-4 w-4 mt-0.5 ${
                          alert.severity === "high"
                            ? "text-red-600"
                            : alert.severity === "medium"
                              ? "text-yellow-600"
                              : "text-blue-600"
                        }`}
                      />
                      <div>
                        <div className="text-sm font-medium">{alert.message}</div>
                        <div className="text-xs text-gray-600 capitalize">{alert.severity} priority</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Delivery Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="text-2xl font-bold">₦456,789</div>
                <div className="text-sm text-gray-600">Total delivery cost (7 days)</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>TechHub Store</span>
                  <span className="font-medium">₦123,456</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Fashion Central</span>
                  <span className="font-medium">₦98,765</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Food Palace</span>
                  <span className="font-medium">₦87,654</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent" size="sm">
                Delivery Report
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Active Discounts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activeDiscounts.map((discount, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium text-sm">{discount.code}</div>
                      <Badge variant="outline">{discount.scope}</Badge>
                    </div>
                    <div className="text-xs text-gray-600 mb-1">
                      {discount.type} • Ends {discount.ends}
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={discount.redemptions} className="flex-1 h-2" />
                      <span className="text-xs font-medium">{discount.redemptions}%</span>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent" size="sm">
                Create Discount
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm" className="h-12 flex-col gap-1 bg-transparent">
                  <Users className="h-4 w-4" />
                  <span className="text-xs">Approve Merchant</span>
                </Button>
                <Button variant="outline" size="sm" className="h-12 flex-col gap-1 bg-transparent">
                  <Package className="h-4 w-4" />
                  <span className="text-xs">Create Discount</span>
                </Button>
                <Button variant="outline" size="sm" className="h-12 flex-col gap-1 bg-transparent">
                  <Wallet className="h-4 w-4" />
                  <span className="text-xs">Settle Now</span>
                </Button>
                <Button variant="outline" size="sm" className="h-12 flex-col gap-1 bg-transparent">
                  <Zap className="h-4 w-4" />
                  <span className="text-xs">Force Update</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">System Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Wifi className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Flutterwave QR</span>
                </div>
                <Badge variant="default" className="bg-green-100 text-green-800">
                  Connected
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Last webhook</span>
                <span className="text-xs text-gray-600">2 min ago</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Webhook failures (24h)</span>
                <span className="text-xs font-medium">3</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">API latency p95</span>
                <span className="text-xs font-medium">245ms</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Last reconciliation</span>
                <span className="text-xs text-gray-600">1 hour ago</span>
              </div>

              <Button variant="outline" className="w-full bg-transparent" size="sm">
                View Logs
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
