"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, MoreHorizontal, Eye, Tag, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock promotion data
const promotions = [
  {
    id: 1,
    name: "New Year Sale",
    code: "NEWYEAR2024",
    type: "Percentage",
    value: 20,
    minAmount: 5000,
    maxDiscount: 2000,
    usageCount: 45,
    usageLimit: 100,
    status: "Active",
    startDate: "2024-01-01",
    endDate: "2024-01-31",
    stores: ["All Stores"],
  },
  {
    id: 2,
    name: "First Time Buyer",
    code: "WELCOME10",
    type: "Fixed",
    value: 1000,
    minAmount: 3000,
    maxDiscount: 1000,
    usageCount: 23,
    usageLimit: 50,
    status: "Active",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    stores: ["Main Store", "Branch Store"],
  },
  {
    id: 3,
    name: "Weekend Special",
    code: "WEEKEND15",
    type: "Percentage",
    value: 15,
    minAmount: 2000,
    maxDiscount: 1500,
    usageCount: 67,
    usageLimit: 200,
    status: "Expired",
    startDate: "2023-12-01",
    endDate: "2023-12-31",
    stores: ["Mall Kiosk"],
  },
]

export default function PromotionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Filter promotions
  const filteredPromotions = promotions.filter((promo) => {
    const matchesSearch =
      promo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      promo.code.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "all" || promo.type === selectedType
    const matchesStatus = selectedStatus === "all" || promo.status === selectedStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700 border-green-200"
      case "Expired":
        return "bg-red-100 text-red-700 border-red-200"
      case "Scheduled":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Paused":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Percentage":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Fixed":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Promotions</h1>
          <p className="text-gray-600">Create and manage discount codes and promotional campaigns</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600">
          <Plus className="mr-2 h-4 w-4" />
          Create Promotion
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Promotions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{promotions.length}</div>
            <div className="text-xs text-gray-500">All campaigns</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Promotions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {promotions.filter((p) => p.status === "Active").length}
            </div>
            <div className="text-xs text-gray-500">Currently running</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {promotions.reduce((sum, p) => sum + p.usageCount, 0)}
            </div>
            <div className="text-xs text-gray-500">Times used</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Savings Generated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">₦45,000</div>
            <div className="text-xs text-gray-500">Customer savings</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search promotions..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Percentage">Percentage</SelectItem>
            <SelectItem value="Fixed">Fixed Amount</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Expired">Expired</SelectItem>
            <SelectItem value="Scheduled">Scheduled</SelectItem>
            <SelectItem value="Paused">Paused</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Promotions Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Promotions ({filteredPromotions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Promotion</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Code</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Type</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Value</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Usage</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Period</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPromotions.map((promo) => (
                  <tr key={promo.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                          <Tag className="h-4 w-4 text-orange-600" />
                        </div>
                        <div>
                          <div className="font-medium">{promo.name}</div>
                          <div className="text-sm text-gray-500">Min: ₦{promo.minAmount.toLocaleString()}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{promo.code}</div>
                    </td>
                    <td className="py-4">
                      <Badge className={`${getTypeColor(promo.type)} text-xs`}>{promo.type}</Badge>
                    </td>
                    <td className="py-4 font-medium">
                      {promo.type === "Percentage" ? `${promo.value}%` : `₦${promo.value.toLocaleString()}`}
                    </td>
                    <td className="py-4">
                      <div className="text-sm">
                        {promo.usageCount} / {promo.usageLimit}
                      </div>
                      <div className="w-16 bg-gray-200 rounded-full h-1 mt-1">
                        <div
                          className="bg-blue-500 h-1 rounded-full"
                          style={{ width: `${(promo.usageCount / promo.usageLimit) * 100}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <span>{promo.startDate}</span>
                      </div>
                      <div className="text-xs text-gray-500">to {promo.endDate}</div>
                    </td>
                    <td className="py-4">
                      <Badge className={`${getStatusColor(promo.status)} text-xs`}>{promo.status}</Badge>
                    </td>
                    <td className="py-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Tag className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
