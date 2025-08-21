"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, MoreHorizontal, ArrowUpDown, Plus, Download } from "lucide-react"
import { cn } from "@/lib/utils"

const orderMetrics = [
  { label: "Orders", value: "0", change: "—" },
  { label: "Items ordered", value: "0", change: "—" },
  { label: "Returns", value: "NGN 0", change: "—" },
  { label: "Orders fulfilled", value: "0", change: "—" },
  { label: "Orders delivered", value: "0", change: "—" },
  { label: "Order to fulfill", value: "0", change: "—" },
]

const orders = [
  {
    id: "#1008GY",
    date: "Aug 12 at 10:05 pm",
    customer: "Ehinomen Ewaiefoh",
    channel: "Online Store",
    total: "₦79,916.75",
    paymentStatus: "Paid",
    fulfillmentStatus: "Fulfilled",
    items: "11 items",
    deliveryStatus: "Agungi, Chevron, Idado, Igboe...",
    deliveryMethod: "Standard",
  },
  {
    id: "#1007GY",
    date: "Aug 6 at 4:42 pm",
    customer: "chiommy Chiommy",
    channel: "Online Store",
    total: "₦24,500.00",
    paymentStatus: "Paid",
    fulfillmentStatus: "Unfulfilled",
    items: "1 item",
    deliveryStatus: "Badore, Ado Road",
    deliveryMethod: "Standard",
  },
  {
    id: "#1006GY",
    date: "Jul 31 at 7:45 am",
    customer: "Homa Jo-ella",
    channel: "Online Store",
    total: "₦13,000.00",
    paymentStatus: "Paid",
    fulfillmentStatus: "Unfulfilled",
    items: "1 item",
    deliveryStatus: "Badore, Ado Road",
    deliveryMethod: "Standard",
  },
  {
    id: "#1005GY",
    date: "Jul 30 at 11:01 am",
    customer: "Stephanie Pever",
    channel: "Online Store",
    total: "₦27,000.00",
    paymentStatus: "Paid",
    fulfillmentStatus: "Unfulfilled",
    items: "2 items",
    deliveryStatus: "EVERY STATE ACROSS NIGERIA OU...",
    deliveryMethod: "Standard",
  },
  {
    id: "#1004GY",
    date: "Jul 30 at 10:58 am",
    customer: "Kwaghga Mimi",
    channel: "Online Store",
    total: "₦39,250.00",
    paymentStatus: "Paid",
    fulfillmentStatus: "Fulfilled",
    items: "2 items",
    deliveryStatus: "EVERY STATE ACROSS NIGERIA OU...",
    deliveryMethod: "Standard",
  },
  {
    id: "#1003GY",
    date: "Jul 14 at 1:32 pm",
    customer: "Jay Ejiofobiri",
    channel: "Online Store",
    total: "₦31,525.00",
    paymentStatus: "Paid",
    fulfillmentStatus: "Fulfilled",
    items: "4 items",
    deliveryStatus: "Ikota, VGC, Orchid, Mega Chic...",
    deliveryMethod: "Standard",
  },
  {
    id: "#1002GY",
    date: "Jul 11 at 2:45 pm",
    customer: "Jay Ejiofobiri",
    channel: "Online Store",
    total: "₦23,785.00",
    paymentStatus: "Paid",
    fulfillmentStatus: "Fulfilled",
    items: "4 items",
    deliveryStatus: "Ikota, VGC, Orchid, Mega Chic...",
    deliveryMethod: "Standard",
  },
  {
    id: "#1001GY",
    date: "May 20 at 9:26 am",
    customer: "Glory Pever",
    channel: "Online Store",
    total: "₦0.00",
    paymentStatus: "Paid",
    fulfillmentStatus: "Unfulfilled",
    items: "0 items",
    deliveryStatus: "Lagos Island, Marina",
    deliveryMethod: "Standard",
  },
]

export default function SuperAdminOrders() {
  const [selectedOrders, setSelectedOrders] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("all")

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedOrders(orders.map((order) => order.id))
    } else {
      setSelectedOrders([])
    }
  }

  const handleSelectOrder = (orderId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrders([...selectedOrders, orderId])
    } else {
      setSelectedOrders(selectedOrders.filter((id) => id !== orderId))
    }
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold text-gray-900">Orders</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-8 bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Select defaultValue="more-actions">
            <SelectTrigger className="w-32 h-8 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="more-actions">More actions</SelectItem>
              <SelectItem value="bulk-edit">Bulk edit</SelectItem>
              <SelectItem value="archive">Archive</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" className="h-8 bg-gray-900 hover:bg-gray-800">
            <Plus className="h-4 w-4 mr-2" />
            Create order
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {orderMetrics.map((metric, index) => (
          <div key={index} className="text-center">
            <div className="text-sm text-gray-600 mb-1">{metric.label}</div>
            <div className="text-2xl font-semibold text-gray-900 mb-1">{metric.value}</div>
            <div className="text-sm text-gray-500">{metric.change}</div>
            <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
              <div className="bg-blue-500 h-1 rounded-full" style={{ width: "0%" }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <Card className="bg-white border border-gray-200 shadow-sm">
        <CardContent className="p-0">
          {/* Filter Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="border-b border-gray-200">
              <TabsList className="h-auto p-0 bg-transparent">
                <TabsTrigger
                  value="all"
                  className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 data-[state=active]:bg-transparent"
                >
                  All
                </TabsTrigger>
                <TabsTrigger
                  value="unfulfilled"
                  className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 data-[state=active]:bg-transparent"
                >
                  Unfulfilled
                </TabsTrigger>
                <TabsTrigger
                  value="unpaid"
                  className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 data-[state=active]:bg-transparent"
                >
                  Unpaid
                </TabsTrigger>
                <TabsTrigger
                  value="open"
                  className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 data-[state=active]:bg-transparent"
                >
                  Open
                </TabsTrigger>
                <TabsTrigger
                  value="archived"
                  className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 data-[state=active]:bg-transparent"
                >
                  Archived
                </TabsTrigger>
                <Button variant="ghost" size="sm" className="ml-2 h-8 w-8 p-0">
                  <Plus className="h-4 w-4" />
                </Button>
              </TabsList>
            </div>

            <TabsContent value={activeTab} className="mt-0">
              {/* Search and Filter Bar */}
              <div className="flex items-center gap-4 p-4 border-b border-gray-200">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search orders" className="pl-10 h-8 bg-white border-gray-300" />
                </div>
                <Button variant="outline" size="sm" className="h-8 bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="h-8 bg-transparent">
                  <ArrowUpDown className="h-4 w-4 mr-2" />
                  Sort
                </Button>
              </div>

              {/* Orders Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="w-12 p-3 text-left">
                        <Checkbox checked={selectedOrders.length === orders.length} onCheckedChange={handleSelectAll} />
                      </th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Order</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Date</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Customer</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Channel</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Total</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Payment status</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Fulfillment status</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Items</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Delivery status</th>
                      <th className="p-3 text-left text-sm font-medium text-gray-600">Delivery method</th>
                      <th className="w-12 p-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="p-3">
                          <Checkbox
                            checked={selectedOrders.includes(order.id)}
                            onCheckedChange={(checked) => handleSelectOrder(order.id, checked as boolean)}
                          />
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                              {order.id}
                            </span>
                          </div>
                        </td>
                        <td className="p-3 text-sm text-gray-600">{order.date}</td>
                        <td className="p-3 text-sm text-gray-900">{order.customer}</td>
                        <td className="p-3 text-sm text-gray-600">{order.channel}</td>
                        <td className="p-3 text-sm font-medium text-gray-900">{order.total}</td>
                        <td className="p-3">
                          <Badge
                            variant="secondary"
                            className={cn("text-xs", order.paymentStatus === "Paid" && "bg-green-100 text-green-800")}
                          >
                            ● {order.paymentStatus}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Badge
                            variant="secondary"
                            className={cn(
                              "text-xs",
                              order.fulfillmentStatus === "Fulfilled" && "bg-green-100 text-green-800",
                              order.fulfillmentStatus === "Unfulfilled" && "bg-yellow-100 text-yellow-800",
                            )}
                          >
                            {order.fulfillmentStatus === "Unfulfilled" && "⚠ "}
                            {order.fulfillmentStatus}
                          </Badge>
                        </td>
                        <td className="p-3 text-sm text-gray-600">{order.items}</td>
                        <td className="p-3 text-sm text-gray-600 max-w-48 truncate">{order.deliveryStatus}</td>
                        <td className="p-3 text-sm text-gray-600">{order.deliveryMethod}</td>
                        <td className="p-3">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-center p-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Learn more about{" "}
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    orders
                  </a>
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
