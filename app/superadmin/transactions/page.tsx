"use client"

import { useState } from "react"
import { Search, Calendar, Filter, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock transaction data with admin/store relationships
const orders = [
  {
    id: "#1008GY",
    date: "Tuesday at 10:05 pm",
    customer: "Ehinomen Ewalefoh",
    channel: "Online Store",
    total: "₦79,916.75",
    paymentStatus: "Paid",
    fulfillmentStatus: "Fulfilled",
    items: "11 items",
    delivery: "Agungi, Chevron, Idado, Igbo...",
    store: "Main Store",
    admin: "Sarah Johnson",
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
    delivery: "Badore, Ado Road",
    store: "Branch Store",
    admin: "Michael Chen",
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
    delivery: "Badore, Ado Road",
    store: "Mall Kiosk",
    admin: "Jessica Williams",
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
    delivery: "EVERY STATE ACROSS NIGERIA OU...",
    store: "Main Store",
    admin: "Sarah Johnson",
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
    delivery: "EVERY STATE ACROSS NIGERIA OU...",
    store: "Branch Store",
    admin: "Michael Chen",
  },
]

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-medium text-gray-900">Orders</h1>
          <Select defaultValue="all-locations">
            <SelectTrigger className="w-32 h-7 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-locations">All locations</SelectItem>
              <SelectItem value="main-store">Main Store</SelectItem>
              <SelectItem value="branch-store">Branch Store</SelectItem>
              <SelectItem value="mall-kiosk">Mall Kiosk</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            Export
          </Button>
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            More actions
          </Button>
          <Button size="sm" className="h-7 bg-gray-900 hover:bg-gray-800 text-white text-xs px-2">
            Create order
          </Button>
        </div>
      </div>

      {/* Stats - Ultra compact */}
      <div className="grid grid-cols-6 gap-3 mb-3">
        <div className="bg-white p-2 rounded border">
          <div className="flex items-center gap-1.5 mb-1">
            <Calendar className="h-2.5 w-2.5 text-gray-500" />
            <span className="text-xs text-gray-600">Today</span>
          </div>
          <div className="text-xs text-gray-600">Orders</div>
          <div className="text-base font-semibold">0</div>
          <div className="text-xs text-gray-500">—</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Items ordered</div>
          <div className="text-base font-semibold">0</div>
          <div className="text-xs text-gray-500">—</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Returns</div>
          <div className="text-base font-semibold">NGN 0</div>
          <div className="text-xs text-gray-500">—</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Orders fulfilled</div>
          <div className="text-base font-semibold">0</div>
          <div className="text-xs text-gray-500">—</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Orders delivered</div>
          <div className="text-base font-semibold">0</div>
          <div className="text-xs text-gray-500">—</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Order to fulfill</div>
          <div className="text-base font-semibold">0</div>
          <div className="text-xs text-gray-500">—</div>
        </div>
      </div>

      {/* Main content area */}
      <div className="bg-white rounded border">
        {/* Tabs */}
        <div className="flex items-center gap-4 px-3 pt-3 border-b">
          <button className="pb-2 text-xs font-medium text-gray-900 border-b-2 border-gray-900">All</button>
          <button className="pb-2 text-xs text-gray-500 hover:text-gray-700">Unfulfilled</button>
          <button className="pb-2 text-xs text-gray-500 hover:text-gray-700">Unpaid</button>
          <button className="pb-2 text-xs text-gray-500 hover:text-gray-700">Open</button>
          <button className="pb-2 text-xs text-gray-500 hover:text-gray-700">Archived</button>
          <button className="pb-2 text-xs text-gray-500 hover:text-gray-700">+</button>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center justify-between p-3 border-b">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
              <Input
                placeholder="Search orders"
                className="pl-7 h-7 w-48 text-xs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
              <Filter className="mr-1 h-2.5 w-2.5" />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
              Sort
            </Button>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-7 w-7 p-0 bg-transparent">
              <MoreHorizontal className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="w-6 px-3 py-2">
                  <input type="checkbox" className="rounded border-gray-300 h-3 w-3" />
                </th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Channel</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Payment status</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fulfillment status
                </th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Delivery status
                </th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Delivery method
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="px-3 py-2">
                    <input type="checkbox" className="rounded border-gray-300 h-3 w-3" />
                  </td>
                  <td className="px-3 py-2">
                    <div className="text-xs font-medium text-blue-600">{order.id}</div>
                  </td>
                  <td className="px-3 py-2 text-xs text-gray-900">{order.date}</td>
                  <td className="px-3 py-2 text-xs text-gray-900">{order.customer}</td>
                  <td className="px-3 py-2 text-xs text-gray-900">{order.channel}</td>
                  <td className="px-3 py-2 text-xs font-medium text-gray-900">{order.total}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-1.5"></div>
                      <span className="text-xs text-gray-900">Paid</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    {order.fulfillmentStatus === "Fulfilled" ? (
                      <div className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-1.5"></div>
                        <span className="text-xs text-gray-900">Fulfilled</span>
                      </div>
                    ) : (
                      <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 text-xs px-1.5 py-0.5">
                        {order.fulfillmentStatus}
                      </Badge>
                    )}
                  </td>
                  <td className="px-3 py-2 text-xs text-gray-900">{order.items}</td>
                  <td className="px-3 py-2 text-xs text-gray-900">{order.delivery}</td>
                  <td className="px-3 py-2 text-xs text-gray-900"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-3 py-2 border-t text-center">
          <p className="text-xs text-gray-500">
            Learn more about{" "}
            <a href="#" className="text-blue-600 hover:underline">
              orders
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
