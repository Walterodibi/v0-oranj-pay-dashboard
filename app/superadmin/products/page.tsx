"use client"

import { useState } from "react"
import { Search } from "lucide-react"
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
    image: "/placeholder.svg?height=40&width=40",
    channels: 1,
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
    image: "/placeholder.svg?height=40&width=40",
    channels: 1,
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
    image: "/placeholder.svg?height=40&width=40",
    channels: 1,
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
    image: "/placeholder.svg?height=40&width=40",
    channels: 1,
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
    image: "/placeholder.svg?height=40&width=40",
    channels: 1,
  },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-sm bg-transparent">
            Export
          </Button>
          <Button variant="outline" size="sm" className="text-sm bg-transparent">
            Import
          </Button>
          <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white text-sm">
            Add product
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Average sell-through rate</div>
          <div className="text-2xl font-semibold">24.29%</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Products by days of inventory remaining</div>
          <div className="text-sm text-gray-500">No data</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">ABC product analysis</div>
          <div className="flex gap-4 text-sm">
            <span className="text-blue-600 border-b-2 border-blue-600 pb-1">NGN 0.00 A</span>
            <span className="text-gray-500">NGN 0.00 B</span>
            <span className="text-gray-500">NGN 0.00 C</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 mb-4 border-b border-gray-200">
        <button className="pb-3 text-sm font-medium text-gray-900 border-b-2 border-gray-900">All</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Active</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Draft</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Archived</button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search products"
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

      {/* Products Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-8 px-4 py-3">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Inventory
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Channels
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <Image
                      className="h-10 w-10 rounded object-cover mr-3"
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={40}
                      height={40}
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Badge className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100 text-xs">
                    Active
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="text-sm text-gray-900">
                    {product.stock} in stock for {product.variants} variants
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{product.category}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{product.channels}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center mt-6">
        <div className="text-sm text-gray-500">1-50</div>
      </div>
    </div>
  )
}
