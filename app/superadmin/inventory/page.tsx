"use client"

import { useState } from "react"
import { Search, Download, Plus, Filter, Package, AlertTriangle, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"

// Mock inventory data across all stores
const inventoryData = [
  {
    id: 1,
    productName: "Coca-Cola",
    sku: "CC-001",
    store: "Main Store",
    currentStock: 122,
    minStock: 50,
    maxStock: 200,
    reorderPoint: 75,
    lastRestocked: "2024-01-10",
    supplier: "Coca-Cola Nigeria",
    status: "Good",
  },
  {
    id: 2,
    productName: "Chivita Juice",
    sku: "CJ-002",
    store: "Branch Store",
    currentStock: 25,
    minStock: 30,
    maxStock: 150,
    reorderPoint: 45,
    lastRestocked: "2024-01-08",
    supplier: "Chi Limited",
    status: "Low Stock",
  },
  {
    id: 3,
    productName: "Beef Sausage",
    sku: "BS-003",
    store: "Mall Kiosk",
    currentStock: 0,
    minStock: 20,
    maxStock: 100,
    reorderPoint: 30,
    lastRestocked: "2024-01-05",
    supplier: "Meat Masters Ltd",
    status: "Out of Stock",
  },
  {
    id: 4,
    productName: "Dettol Soap",
    sku: "DS-005",
    store: "Main Store",
    currentStock: 180,
    minStock: 50,
    maxStock: 200,
    reorderPoint: 75,
    lastRestocked: "2024-01-12",
    supplier: "Reckitt Benckiser",
    status: "Overstocked",
  },
]

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStore, setSelectedStore] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Filter inventory
  const filteredInventory = inventoryData.filter((item) => {
    const matchesSearch =
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStore = selectedStore === "all" || item.store === selectedStore
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus

    return matchesSearch && matchesStore && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Good":
        return "bg-green-100 text-green-700 border-green-200"
      case "Low Stock":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Out of Stock":
        return "bg-red-100 text-red-700 border-red-200"
      case "Overstocked":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getStockPercentage = (current: number, max: number) => {
    return Math.min((current / max) * 100, 100)
  }

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-lg font-medium">Inventory</h1>
          <p className="text-xs text-gray-600">Monitor and manage inventory levels across all stores</p>
        </div>
        <div className="flex gap-1.5">
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            <Download className="mr-1.5 h-3 w-3" />
            Export
          </Button>
          <Button size="sm" className="h-7 bg-gray-900 hover:bg-gray-800 text-white text-xs px-2">
            <Plus className="mr-1.5 h-3 w-3" />
            Add Stock
          </Button>
        </div>
      </div>

      {/* Analytics Banner - Consistent */}
      <div className="grid grid-cols-3 gap-3 mb-3">
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Stock turnover rate</div>
          <div className="text-base font-semibold">2.4x</div>
          <div className="text-xs text-green-600">+0.3 from last month</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Inventory by stock status</div>
          <div className="flex gap-3 text-xs">
            <span className="text-green-600 border-b border-green-600 pb-0.5">Good: 65%</span>
            <span className="text-yellow-600">Low: 25%</span>
            <span className="text-red-600">Out: 10%</span>
          </div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Top moving categories</div>
          <div className="flex gap-3 text-xs">
            <span className="text-blue-600 border-b border-blue-600 pb-0.5">Beverages</span>
            <span className="text-gray-500">Snacks</span>
            <span className="text-purple-600">Personal Care</span>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="bg-white rounded border">
        {/* Search and Filters */}
        <div className="flex items-center gap-2 p-3 border-b">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
            <Input
              placeholder="Search inventory..."
              className="pl-7 h-7 text-xs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={selectedStore} onValueChange={setSelectedStore}>
            <SelectTrigger className="w-32 h-7 text-xs">
              <SelectValue placeholder="Store" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stores</SelectItem>
              <SelectItem value="Main Store">Main Store</SelectItem>
              <SelectItem value="Branch Store">Branch Store</SelectItem>
              <SelectItem value="Mall Kiosk">Mall Kiosk</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-24 h-7 text-xs">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Good">Good</SelectItem>
              <SelectItem value="Low Stock">Low Stock</SelectItem>
              <SelectItem value="Out of Stock">Out of Stock</SelectItem>
              <SelectItem value="Overstocked">Overstocked</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            <Filter className="mr-1 h-2.5 w-2.5" />
            More Filters
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Store</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Current Stock</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Level</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Reorder Point</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Last Restocked</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="px-3 py-2">
                    <div>
                      <div className="text-xs font-medium">{item.productName}</div>
                      <div className="text-xs text-gray-500 font-mono">{item.sku}</div>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs px-1.5 py-0.5">
                      {item.store}
                    </Badge>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <Package className="h-3 w-3 text-gray-400" />
                      <span className="text-xs font-medium">{item.currentStock}</span>
                      <span className="text-xs text-gray-500">/ {item.maxStock}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="w-20">
                      <Progress value={getStockPercentage(item.currentStock, item.maxStock)} className="h-1.5" />
                      <div className="text-xs text-gray-500 mt-0.5">
                        {Math.round(getStockPercentage(item.currentStock, item.maxStock))}%
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1">
                      {item.currentStock <= item.reorderPoint && <AlertTriangle className="h-3 w-3 text-yellow-500" />}
                      <span className="text-xs">{item.reorderPoint}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2 text-xs text-gray-600">{item.lastRestocked}</td>
                  <td className="px-3 py-2">
                    <Badge className={`${getStatusColor(item.status)} text-xs px-1.5 py-0.5`}>{item.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-1.5 text-sm">
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {inventoryData
                .filter((item) => item.status === "Low Stock")
                .map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <div className="text-xs font-medium">{item.productName}</div>
                      <div className="text-xs text-gray-500">{item.store}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-yellow-600">{item.currentStock}</div>
                      <div className="text-xs text-gray-500">Min: {item.minStock}</div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-1.5 text-sm">
              <TrendingDown className="h-4 w-4 text-red-500" />
              Out of Stock
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {inventoryData
                .filter((item) => item.status === "Out of Stock")
                .map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <div className="text-xs font-medium">{item.productName}</div>
                      <div className="text-xs text-gray-500">{item.store}</div>
                    </div>
                    <Button size="sm" className="h-6 bg-gray-900 hover:bg-gray-800 text-white text-xs px-2">
                      Restock
                    </Button>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-1.5 text-sm">
              <Package className="h-4 w-4 text-blue-500" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-xs font-medium">Coca-Cola restocked</div>
                  <div className="text-xs text-gray-500">Main Store • 2 hours ago</div>
                </div>
                <div className="text-xs text-green-600">+50 units</div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-xs font-medium">Chivita Juice sold</div>
                  <div className="text-xs text-gray-500">Branch Store • 4 hours ago</div>
                </div>
                <div className="text-xs text-red-600">-15 units</div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-xs font-medium">Dettol Soap restocked</div>
                  <div className="text-xs text-gray-500">Mall Kiosk • 1 day ago</div>
                </div>
                <div className="text-xs text-green-600">+100 units</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
