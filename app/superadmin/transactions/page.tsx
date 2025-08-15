"use client"

import { useState } from "react"
import { Search, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const orders = [
  {
    id: "#1008GY",
    date: "Tuesday at 10:05 pm",
    customer: "Ehinomen Ewalefoh",
    channel: "Online Store",
    total: "₦79,916.75",
    paymentStatus: "Paid",
    fulfillmentStatus: "Unfulfilled",
    items: "11 items",
    delivery: "Agungi, Chevron, Idado, Igbo...",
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
  },
]

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-semibold text-gray-900">Orders</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-sm bg-transparent">
            Export
          </Button>
          <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white text-sm">
            Create order
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-6 gap-6 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">Today</span>
          </div>
          <div className="text-sm text-gray-600 mb-1">Orders</div>
          <div className="text-2xl font-semibold">0</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Items ordered</div>
          <div className="text-2xl font-semibold">0</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Returns</div>
          <div className="text-2xl font-semibold">NGN 0</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Orders fulfilled</div>
          <div className="text-2xl font-semibold">0</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Orders delivered</div>
          <div className="text-2xl font-semibold">0</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Order to fulfill</div>
          <div className="text-2xl font-semibold">0</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 mb-4 border-b border-gray-200">
        <button className="pb-3 text-sm font-medium text-gray-900 border-b-2 border-gray-900">All</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Unfulfilled</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Unpaid</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Open</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Archived</button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search orders"
            className="pl-10 text-sm border-gray-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" size="sm" className="text-sm bg-transparent">
          Filter
        </Button>
        <Button variant="outline" size="sm" className="text-sm bg-transparent">
          Sort
        </Button>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-8 px-4 py-3">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Channel
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Payment status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fulfillment status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Delivery status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Delivery method
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-blue-600">{order.id}</div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{order.date}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{order.customer}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{order.channel}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{order.total}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-gray-400 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-900">Paid</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100 text-xs">
                    {order.fulfillmentStatus}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{order.items}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{order.delivery}</td>
                <td className="px-4 py-3 text-sm text-gray-900"></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
