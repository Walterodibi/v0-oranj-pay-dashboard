"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, MoreHorizontal, Eye, Truck, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock driver data
const drivers = [
  {
    id: 1,
    name: "Ahmed Hassan",
    email: "ahmed.hassan@oranjpay.com",
    phone: "+234 801 234 5678",
    vehicle: "Honda CRV - ABC123XY",
    zone: "Lagos Island",
    status: "Available",
    rating: 4.8,
    totalDeliveries: 245,
    completedToday: 8,
    earnings: 45000,
  },
  {
    id: 2,
    name: "Kemi Adebayo",
    email: "kemi.adebayo@oranjpay.com",
    phone: "+234 802 345 6789",
    vehicle: "Toyota Corolla - XYZ789AB",
    zone: "Victoria Island",
    status: "On Delivery",
    rating: 4.9,
    totalDeliveries: 189,
    completedToday: 6,
    earnings: 38000,
  },
  {
    id: 3,
    name: "Ibrahim Musa",
    email: "ibrahim.musa@oranjpay.com",
    phone: "+234 803 456 7890",
    vehicle: "Bajaj Boxer - DEF456GH",
    zone: "Ikeja",
    status: "Offline",
    rating: 4.6,
    totalDeliveries: 167,
    completedToday: 0,
    earnings: 32000,
  },
]

export default function DriverManagementPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedZone, setSelectedZone] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Filter drivers
  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery)
    const matchesZone = selectedZone === "all" || driver.zone === selectedZone
    const matchesStatus = selectedStatus === "all" || driver.status === selectedStatus

    return matchesSearch && matchesZone && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-700 border-green-200"
      case "On Delivery":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Offline":
        return "bg-gray-100 text-gray-700 border-gray-200"
      case "Break":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return "text-green-600"
    if (rating >= 4.0) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Driver Management</h1>
          <p className="text-gray-600">Manage delivery drivers and track their performance</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600">
          <Plus className="mr-2 h-4 w-4" />
          Add Driver
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Drivers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{drivers.length}</div>
            <div className="text-xs text-gray-500">Registered drivers</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Available Now</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {drivers.filter((d) => d.status === "Available").length}
            </div>
            <div className="text-xs text-gray-500">Ready for delivery</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">On Delivery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {drivers.filter((d) => d.status === "On Delivery").length}
            </div>
            <div className="text-xs text-gray-500">Currently delivering</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Today's Deliveries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {drivers.reduce((sum, d) => sum + d.completedToday, 0)}
            </div>
            <div className="text-xs text-gray-500">Completed today</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search drivers..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedZone} onValueChange={setSelectedZone}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Zone" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Zones</SelectItem>
            <SelectItem value="Lagos Island">Lagos Island</SelectItem>
            <SelectItem value="Victoria Island">Victoria Island</SelectItem>
            <SelectItem value="Ikeja">Ikeja</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Available">Available</SelectItem>
            <SelectItem value="On Delivery">On Delivery</SelectItem>
            <SelectItem value="Offline">Offline</SelectItem>
            <SelectItem value="Break">On Break</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Drivers Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Drivers ({filteredDrivers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Driver</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Contact</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Vehicle</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Zone</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Rating</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Today</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Earnings</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.map((driver) => (
                  <tr key={driver.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Truck className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium">{driver.name}</div>
                          <div className="text-sm text-gray-500">{driver.totalDeliveries} total deliveries</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div>
                        <div className="text-sm">{driver.email}</div>
                        <div className="text-sm text-gray-500">{driver.phone}</div>
                      </div>
                    </td>
                    <td className="py-4 text-sm">{driver.vehicle}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span className="text-sm">{driver.zone}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <Badge className={`${getStatusColor(driver.status)} text-xs`}>{driver.status}</Badge>
                    </td>
                    <td className="py-4">
                      <div className={`text-sm font-medium ${getRatingColor(driver.rating)}`}>⭐ {driver.rating}</div>
                    </td>
                    <td className="py-4">
                      <div className="text-sm font-medium">{driver.completedToday}</div>
                      <div className="text-xs text-gray-500">deliveries</div>
                    </td>
                    <td className="py-4 font-medium">₦{driver.earnings.toLocaleString()}</td>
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
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Driver
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <MapPin className="mr-2 h-4 w-4" />
                            Track Location
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Remove Driver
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
