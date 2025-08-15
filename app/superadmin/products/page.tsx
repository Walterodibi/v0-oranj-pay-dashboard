"use client"

import { useState } from "react"
import { Search, Filter, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const products = [
  {
    id: 1,
    name: "Charm Fancy Satchel Bag",
    sku: "CC-001",
    category: "Satchel Bags",
    price: 250,
    stock: 1,
    variants: 5,
    status: "Active",
    image: "/placeholder.svg?height=32&width=32",
    channels: 1,
    store: "Main Store",
    admin: "Sarah Johnson",
  },
  {
    id: 2,
    name: "Vancleef ins Bracelets",
    sku: "CJ-002",
    category: "Bracelets",
    price: 500,
    stock: 0,
    variants: 6,
    status: "Active",
    image: "/placeholder.svg?height=32&width=32",
    channels: 1,
    store: "Branch Store",
    admin: "Michael Chen",
  },
  {
    id: 3,
    name: "REAL GOLD PLATED BRACELETS",
    sku: "BS-003",
    category: "Bracelets",
    price: 1200,
    stock: 2,
    variants: 3,
    status: "Active",
    image: "/placeholder.svg?height=32&width=32",
    channels: 1,
    store: "Mall Kiosk",
    admin: "Jessica Williams",
  },
  {
    id: 4,
    name: "Small Cute Tote Bag",
    sku: "WH-004",
    category: "Shopper Bags",
    price: 5000,
    stock: 2,
    variants: 2,
    status: "Active",
    image: "/placeholder.svg?height=32&width=32",
    channels: 1,
    store: "Main Store",
    admin: "Sarah Johnson",
  },
  {
    id: 5,
    name: "Garden of eden petals necklace set",
    sku: "DS-005",
    category: "Necklaces",
    price: 350,
    stock: 2,
    variants: 2,
    status: "Active",
    image: "/placeholder.svg?height=32&width=32",
    channels: 1,
    store: "Branch Store",
    admin: "Michael Chen",
  },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-medium text-gray-900">Products</h1>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            Export
          </Button>
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            Import
          </Button>
          <Button size="sm" className="h-7 bg-gray-900 hover:bg-gray-800 text-white text-xs px-2">
            Add product
          </Button>
        </div>
      </div>

      {/* Stats - Ultra compact */}
      <div className="grid grid-cols-3 gap-3 mb-3">
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Average sell-through rate</div>
          <div className="text-base font-semibold">24.29%</div>
          <div className="text-xs text-gray-500">—</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Products by days of inventory remaining</div>
          <div className="text-xs text-gray-500">No data</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">ABC product analysis</div>
          <div className="flex gap-3 text-xs">
            <span className="text-blue-600 border-b border-blue-600 pb-0.5">NGN 0.00 A</span>
            <span className="text-gray-500">NGN 0.00 B</span>
            <span className="text-gray-500">NGN 0.00 C</span>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="bg-white rounded border">
        {/* Tabs */}
        <div className="flex items-center gap-4 px-3 pt-3 border-b">
          <button className="pb-2 text-xs font-medium text-gray-900 border-b-2 border-gray-900">All</button>
          <button className="pb-2 text-xs text-gray-500 hover:text-gray-700">Active</button>
          <button className="pb-2 text-xs text-gray-500 hover:text-gray-700">Draft</button>
          <button className="pb-2 text-xs text-gray-500 hover:text-gray-700">Archived</button>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center justify-between p-3 border-b">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
              <Input
                placeholder="Search products"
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
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Inventory</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Channels</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="px-3 py-2">
                    <input type="checkbox" className="rounded border-gray-300 h-3 w-3" />
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center">
                      <Image
                        className="h-8 w-8 rounded object-cover mr-2"
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={32}
                        height={32}
                      />
                      <div>
                        <div className="text-xs font-medium text-gray-900">{product.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 text-xs px-1.5 py-0.5">
                      Active
                    </Badge>
                  </td>
                  <td className="px-3 py-2">
                    <div className="text-xs text-gray-900">
                      {product.stock} in stock for {product.variants} variants
                    </div>
                  </td>
                  <td className="px-3 py-2 text-xs text-gray-900">{product.category}</td>
                  <td className="px-3 py-2 text-xs text-gray-900">{product.channels}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-3 py-2 border-t text-center">
          <div className="text-xs text-gray-500">1-50</div>
        </div>
      </div>
    </div>
  )
}
