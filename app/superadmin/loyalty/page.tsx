"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, MoreHorizontal, Eye, Gift, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock loyalty program data
const loyaltyPrograms = [
  {
    id: 1,
    name: "VIP Rewards",
    type: "Points",
    earnRate: "1 point per ₦100",
    redeemRate: "100 points = ₦10",
    members: 245,
    totalPoints: 125000,
    status: "Active",
    tiers: ["Bronze", "Silver", "Gold"],
    benefits: ["5% discount", "Free delivery", "Birthday bonus"],
  },
  {
    id: 2,
    name: "Cashback Program",
    type: "Cashback",
    earnRate: "2% cashback",
    redeemRate: "Instant cashback",
    members: 189,
    totalPoints: 0,
    status: "Active",
    tiers: ["Standard"],
    benefits: ["2% cashback", "Monthly bonus"],
  },
  {
    id: 3,
    name: "Student Discount",
    type: "Discount",
    earnRate: "15% discount",
    redeemRate: "Instant discount",
    members: 67,
    totalPoints: 0,
    status: "Paused",
    tiers: ["Student"],
    benefits: ["15% discount", "Special offers"],
  },
]

export default function LoyaltyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Filter loyalty programs
  const filteredPrograms = loyaltyPrograms.filter((program) => {
    const matchesSearch = program.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "all" || program.type === selectedType
    const matchesStatus = selectedStatus === "all" || program.status === selectedStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700 border-green-200"
      case "Paused":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Inactive":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Points":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "Cashback":
        return "bg-green-100 text-green-700 border-green-200"
      case "Discount":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Loyalty Programs</h1>
          <p className="text-gray-600">Create and manage customer loyalty and rewards programs</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600">
          <Plus className="mr-2 h-4 w-4" />
          Create Program
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Programs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loyaltyPrograms.length}</div>
            <div className="text-xs text-gray-500">Active programs</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {loyaltyPrograms.reduce((sum, p) => sum + p.members, 0)}
            </div>
            <div className="text-xs text-gray-500">Enrolled customers</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Points Issued</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {loyaltyPrograms.reduce((sum, p) => sum + p.totalPoints, 0).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Total points</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Redemption Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">68%</div>
            <div className="text-xs text-gray-500">Points redeemed</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search loyalty programs..."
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
            <SelectItem value="Points">Points</SelectItem>
            <SelectItem value="Cashback">Cashback</SelectItem>
            <SelectItem value="Discount">Discount</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Paused">Paused</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Loyalty Programs Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Loyalty Programs ({filteredPrograms.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Program</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Type</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Earn Rate</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Members</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Points Issued</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Tiers</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPrograms.map((program) => (
                  <tr key={program.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                          <Gift className="h-4 w-4 text-purple-600" />
                        </div>
                        <div>
                          <div className="font-medium">{program.name}</div>
                          <div className="text-sm text-gray-500">{program.redeemRate}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <Badge className={`${getTypeColor(program.type)} text-xs`}>{program.type}</Badge>
                    </td>
                    <td className="py-4 text-sm">{program.earnRate}</td>
                    <td className="py-4 font-medium">{program.members}</td>
                    <td className="py-4 font-medium">{program.totalPoints.toLocaleString()}</td>
                    <td className="py-4">
                      <div className="flex flex-wrap gap-1">
                        {program.tiers.map((tier, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <Star className="h-3 w-3 mr-1" />
                            {tier}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="py-4">
                      <Badge className={`${getStatusColor(program.status)} text-xs`}>{program.status}</Badge>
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
                            Edit Program
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Gift className="mr-2 h-4 w-4" />
                            Manage Rewards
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
