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

  const getStockLevel = (current: number, min: number, max: number) => {
    if (current === 0) return "empty"
    if (current < min) return "low"
    if (current > max * 0.9) return "high"
    return "normal"
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Inventory</h1>
          <p className="text-gray-600">Monitor and manage inventory levels across all stores</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="mr-2 h-4 w-4" />
            Add Stock
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventoryData.length}</div>
            <div className="text-xs text-gray-500">Across all stores</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Low Stock Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {inventoryData.filter((item) => item.status === "Low Stock").length}
            </div>
            <div className="text-xs text-gray-500">Need restocking</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Out of Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {inventoryData.filter((item) => item.status === "Out of Stock").length}
            </div>
            <div className="text-xs text-gray-500">Immediate attention</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₦2.4M</div>
            <div className="text-xs text-gray-500">Inventory value</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search inventory..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedStore} onValueChange={setSelectedStore}>
          <SelectTrigger className="w-40">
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
          <SelectTrigger className="w-32">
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
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          More Filters
        </Button>
      </div>

      {/* Inventory Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Inventory Items ({filteredInventory.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Product</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Store</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Current Stock</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Stock Level</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Reorder Point</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Last Restocked</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div>
                        <div className="font-medium">{item.productName}</div>
                        <div className="text-sm text-gray-500 font-mono">{item.sku}</div>
                      </div>
                    </td>
                    <td className="py-4">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {item.store}
                      </Badge>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{item.currentStock}</span>
                        <span className="text-sm text-gray-500">/ {item.maxStock}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="w-24">
                        <Progress value={getStockPercentage(item.currentStock, item.maxStock)} className="h-2" />
                        <div className="text-xs text-gray-500 mt-1">
                          {Math.round(getStockPercentage(item.currentStock, item.maxStock))}%
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-1">
                        {item.currentStock <= item.reorderPoint && (
                          <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        )}
                        <span className="text-sm">{item.reorderPoint}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-gray-600">{item.lastRestocked}</td>
                    <td className="py-4">
                      <Badge className={`${getStatusColor(item.status)} text-xs`}>{item.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {inventoryData
                .filter((item) => item.status === "Low Stock")
                .map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <div className="text-sm font-medium">{item.productName}</div>
                      <div className="text-xs text-gray-500">{item.store}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-yellow-600">{item.currentStock}</div>
                      <div className="text-xs text-gray-500">Min: {item.minStock}</div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-red-500" />
              Out of Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {inventoryData
                .filter((item) => item.status === "Out of Stock")
                .map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <div className="text-sm font-medium">{item.productName}</div>
                      <div className="text-xs text-gray-500">{item.store}</div>
                    </div>
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                      Restock
                    </Button>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-blue-500" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm font-medium">Coca-Cola restocked</div>
                  <div className="text-xs text-gray-500">Main Store • 2 hours ago</div>
                </div>
                <div className="text-sm text-green-600">+50 units</div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm font-medium">Chivita Juice sold</div>
                  <div className="text-xs text-gray-500">Branch Store • 4 hours ago</div>
                </div>
                <div className="text-sm text-red-600">-15 units</div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm font-medium">Dettol Soap restocked</div>
                  <div className="text-xs text-gray-500">Mall Kiosk • 1 day ago</div>
                </div>
                <div className="text-sm text-green-600">+100 units</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
