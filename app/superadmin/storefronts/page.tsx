"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, MoreHorizontal, Eye, Store, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock storefront data
const storefronts = [
  {
    id: 1,
    name: "Main Store",
    address: "123 Lagos Street, Victoria Island, Lagos",
    manager: "Sarah Johnson",
    status: "Active",
    revenue: 450000,
    products: 156,
    staff: 8,
    openingHours: "8:00 AM - 10:00 PM",
    type: "Retail",
  },
  {
    id: 2,
    name: "Branch Store",
    address: "456 Abuja Road, Garki, Abuja",
    manager: "Michael Chen",
    status: "Active",
    revenue: 320000,
    products: 124,
    staff: 6,
    openingHours: "9:00 AM - 9:00 PM",
    type: "Retail",
  },
  {
    id: 3,
    name: "Mall Kiosk",
    address: "Shoprite Mall, Ikeja, Lagos",
    manager: "Jessica Williams",
    status: "Maintenance",
    revenue: 180000,
    products: 89,
    staff: 3,
    openingHours: "10:00 AM - 8:00 PM",
    type: "Kiosk",
  },
]

export default function StorefrontsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Filter storefronts
  const filteredStorefronts = storefronts.filter((store) => {
    const matchesSearch =
      store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.manager.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "all" || store.type === selectedType
    const matchesStatus = selectedStatus === "all" || store.status === selectedStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700 border-green-200"
      case "Maintenance":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Closed":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Retail":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Kiosk":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "Restaurant":
        return "bg-orange-100 text-orange-700 border-orange-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Storefronts</h1>
          <p className="text-gray-600">Manage all store locations and their operations</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600">
          <Plus className="mr-2 h-4 w-4" />
          Add Storefront
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Stores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{storefronts.length}</div>
            <div className="text-xs text-gray-500">All locations</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Stores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {storefronts.filter((s) => s.status === "Active").length}
            </div>
            <div className="text-xs text-gray-500">Currently operating</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              ₦{storefronts.reduce((sum, s) => sum + s.revenue, 0).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">This month</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Staff</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{storefronts.reduce((sum, s) => sum + s.staff, 0)}</div>
            <div className="text-xs text-gray-500">Across all stores</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search storefronts..."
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
            <SelectItem value="Retail">Retail</SelectItem>
            <SelectItem value="Kiosk">Kiosk</SelectItem>
            <SelectItem value="Restaurant">Restaurant</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Maintenance">Maintenance</SelectItem>
            <SelectItem value="Closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Storefronts Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Storefronts ({filteredStorefronts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Store</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Location</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Manager</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Type</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Revenue</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Products</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Staff</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStorefronts.map((store) => (
                  <tr key={store.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                          <Store className="h-4 w-4 text-orange-600" />
                        </div>
                        <div>
                          <div className="font-medium">{store.name}</div>
                          <div className="text-sm text-gray-500">{store.openingHours}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                        <div className="text-sm max-w-xs">{store.address}</div>
                      </div>
                    </td>
                    <td className="py-4 text-sm">{store.manager}</td>
                    <td className="py-4">
                      <Badge className={`${getTypeColor(store.type)} text-xs`}>{store.type}</Badge>
                    </td>
                    <td className="py-4 font-medium">₦{store.revenue.toLocaleString()}</td>
                    <td className="py-4">{store.products}</td>
                    <td className="py-4">{store.staff}</td>
                    <td className="py-4">
                      <Badge className={`${getStatusColor(store.status)} text-xs`}>{store.status}</Badge>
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
                            Edit Store
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Store className="mr-2 h-4 w-4" />
                            Manage Inventory
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Close Store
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
