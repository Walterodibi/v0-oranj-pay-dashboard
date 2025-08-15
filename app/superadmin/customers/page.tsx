"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, MoreHorizontal, Eye, Users, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock customer data
const customers = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@email.com",
    phone: "+234 801 234 5678",
    totalSpent: 125000,
    totalOrders: 24,
    loyaltyPoints: 1250,
    status: "Active",
    joinDate: "2023-06-15",
    lastOrder: "2024-01-15",
    tier: "Gold",
  },
  {
    id: 2,
    name: "Bob Wilson",
    email: "bob.wilson@email.com",
    phone: "+234 802 345 6789",
    totalSpent: 89500,
    totalOrders: 18,
    loyaltyPoints: 895,
    status: "Active",
    joinDate: "2023-08-20",
    lastOrder: "2024-01-14",
    tier: "Silver",
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol.davis@email.com",
    phone: "+234 803 456 7890",
    totalSpent: 67200,
    totalOrders: 12,
    loyaltyPoints: 672,
    status: "Inactive",
    joinDate: "2023-09-10",
    lastOrder: "2024-01-05",
    tier: "Bronze",
  },
]

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTier, setSelectedTier] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Filter customers
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery)
    const matchesTier = selectedTier === "all" || customer.tier === selectedTier
    const matchesStatus = selectedStatus === "all" || customer.status === selectedStatus

    return matchesSearch && matchesTier && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700 border-green-200"
      case "Inactive":
        return "bg-gray-100 text-gray-700 border-gray-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Gold":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Silver":
        return "bg-gray-100 text-gray-700 border-gray-200"
      case "Bronze":
        return "bg-orange-100 text-orange-700 border-orange-200"
      default:
        return "bg-blue-100 text-blue-700 border-blue-200"
    }
  }

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-lg font-medium">Customers</h1>
          <p className="text-xs text-gray-600">Manage customer relationships and loyalty programs</p>
        </div>
        <Button size="sm" className="h-7 bg-gray-900 hover:bg-gray-800 text-white text-xs px-2">
          <Plus className="mr-1.5 h-3 w-3" />
          Add Customer
        </Button>
      </div>

      {/* Analytics Banner - Consistent */}
      <div className="grid grid-cols-3 gap-3 mb-3">
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Customer lifetime value</div>
          <div className="text-base font-semibold">₦93,900</div>
          <div className="text-xs text-green-600">+15.2% from last month</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Customers by tier</div>
          <div className="flex gap-3 text-xs">
            <span className="text-yellow-600 border-b border-yellow-600 pb-0.5">Gold: 33%</span>
            <span className="text-gray-500">Silver: 33%</span>
            <span className="text-orange-600">Bronze: 34%</span>
          </div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600 mb-1">Retention rate</div>
          <div className="text-base font-semibold">85.4%</div>
          <div className="text-xs text-green-600">+2.1% from last month</div>
        </div>
      </div>

      {/* Main content area */}
      <div className="bg-white rounded border">
        {/* Search and Filters */}
        <div className="flex items-center gap-2 p-3 border-b">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
            <Input
              placeholder="Search customers..."
              className="pl-7 h-7 text-xs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={selectedTier} onValueChange={setSelectedTier}>
            <SelectTrigger className="w-24 h-7 text-xs">
              <SelectValue placeholder="Tier" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tiers</SelectItem>
              <SelectItem value="Gold">Gold</SelectItem>
              <SelectItem value="Silver">Silver</SelectItem>
              <SelectItem value="Bronze">Bronze</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-24 h-7 text-xs">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Total Spent</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Loyalty Points</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Tier</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-b hover:bg-gray-50">
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                        <Users className="h-3 w-3 text-gray-600" />
                      </div>
                      <div>
                        <div className="text-xs font-medium">{customer.name}</div>
                        <div className="text-xs text-gray-500">Joined {customer.joinDate}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <div>
                      <div className="text-xs">{customer.email}</div>
                      <div className="text-xs text-gray-500">{customer.phone}</div>
                    </div>
                  </td>
                  <td className="px-3 py-2 text-xs font-medium">₦{customer.totalSpent.toLocaleString()}</td>
                  <td className="px-3 py-2 text-xs">{customer.totalOrders}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1">
                      <Gift className="h-2.5 w-2.5 text-purple-500" />
                      <span className="text-xs font-medium">{customer.loyaltyPoints}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <Badge className={`${getTierColor(customer.tier)} text-xs px-1.5 py-0.5`}>{customer.tier}</Badge>
                  </td>
                  <td className="px-3 py-2">
                    <Badge className={`${getStatusColor(customer.status)} text-xs px-1.5 py-0.5`}>
                      {customer.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="text-xs">
                          <Eye className="mr-1.5 h-3 w-3" />
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs">
                          <Edit className="mr-1.5 h-3 w-3" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs">
                          <Gift className="mr-1.5 h-3 w-3" />
                          Manage Points
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600 text-xs">
                          <Trash2 className="mr-1.5 h-3 w-3" />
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
      </div>
    </div>
  )
}
