"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Shield, Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Eye, Clock, DollarSign } from "lucide-react"

export default function CashierManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const cashiers = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice.johnson@store1.com",
      store: "Main Store",
      status: "Active",
      shift: "Morning",
      totalSales: "₦125,000",
      transactionsToday: 45,
      lastActive: "2 minutes ago",
    },
    {
      id: 2,
      name: "Bob Wilson",
      email: "bob.wilson@store2.com",
      store: "Branch Store",
      status: "Active",
      shift: "Evening",
      totalSales: "₦89,500",
      transactionsToday: 32,
      lastActive: "15 minutes ago",
    },
    {
      id: 3,
      name: "Carol Davis",
      email: "carol.davis@store1.com",
      store: "Main Store",
      status: "Offline",
      shift: "Night",
      totalSales: "₦67,200",
      transactionsToday: 0,
      lastActive: "3 hours ago",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Offline":
        return "bg-gray-100 text-gray-800"
      case "Break":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getShiftColor = (shift: string) => {
    switch (shift) {
      case "Morning":
        return "bg-blue-100 text-blue-800"
      case "Evening":
        return "bg-orange-100 text-orange-800"
      case "Night":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6" />
          <h1 className="text-2xl font-semibold">Cashier Management</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Export</Button>
          <Button variant="outline">Import</Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Cashier
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Cashier</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <Input placeholder="Full Name" />
                <Input placeholder="Email Address" type="email" />
                <Input placeholder="Phone Number" />
                <select className="w-full p-2 border rounded-md">
                  <option>Select Store</option>
                  <option>Main Store</option>
                  <option>Branch Store</option>
                  <option>Mall Outlet</option>
                </select>
                <select className="w-full p-2 border rounded-md">
                  <option>Select Shift</option>
                  <option>Morning (6AM - 2PM)</option>
                  <option>Evening (2PM - 10PM)</option>
                  <option>Night (10PM - 6AM)</option>
                </select>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                  <Button className="flex-1">Create Cashier</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search cashiers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <select className="p-2 border rounded-md text-sm">
              <option>All Stores</option>
              <option>Main Store</option>
              <option>Branch Store</option>
              <option>Mall Outlet</option>
            </select>
            <select className="p-2 border rounded-md text-sm">
              <option>All Status</option>
              <option>Active</option>
              <option>Offline</option>
              <option>Break</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">24</div>
            <div className="text-sm text-gray-600">Total Cashiers</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">18</div>
            <div className="text-sm text-gray-600">Active Now</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">₦2.4M</div>
            <div className="text-sm text-gray-600">Today's Sales</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">1,247</div>
            <div className="text-sm text-gray-600">Transactions Today</div>
          </CardContent>
        </Card>
      </div>

      {/* Cashier Table */}
      <Card>
        <CardHeader>
          <CardTitle>Cashier List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cashier</TableHead>
                <TableHead>Store</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Shift</TableHead>
                <TableHead>Today's Sales</TableHead>
                <TableHead>Transactions</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cashiers.map((cashier) => (
                <TableRow key={cashier.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        {cashier.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="font-medium">{cashier.name}</div>
                        <div className="text-sm text-gray-500">{cashier.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{cashier.store}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(cashier.status)}>{cashier.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getShiftColor(cashier.shift)}>{cashier.shift}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3 text-green-600" />
                      <span className="font-medium">{cashier.totalSales}</span>
                    </div>
                  </TableCell>
                  <TableCell>{cashier.transactionsToday}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="h-3 w-3" />
                      {cashier.lastActive}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          View Performance
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Cashier
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Clock className="h-4 w-4 mr-2" />
                          View Schedule
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove Cashier
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
