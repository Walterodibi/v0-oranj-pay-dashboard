"use client"

import { useState } from "react"
import { Search, Edit, Trash2, MoreHorizontal, UserPlus, Eye, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock cashier data
const cashiers = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@oranjpay.com",
    store: "Main Store",
    shift: "Morning",
    status: "Active",
    lastLogin: "2024-01-15 08:30 AM",
    todaySales: 45000,
    todayTransactions: 24,
    performance: 95,
    createdAt: "2023-06-15",
  },
  {
    id: 2,
    name: "Alice Smith",
    email: "alice.smith@oranjpay.com",
    store: "Branch Store",
    shift: "Evening",
    status: "Active",
    lastLogin: "2024-01-15 02:15 PM",
    todaySales: 32000,
    todayTransactions: 18,
    performance: 88,
    createdAt: "2023-08-20",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob.johnson@oranjpay.com",
    store: "Mall Kiosk",
    shift: "Full Day",
    status: "Offline",
    lastLogin: "2024-01-14 06:45 PM",
    todaySales: 0,
    todayTransactions: 0,
    performance: 92,
    createdAt: "2023-09-10",
  },
]

export default function CashierManagementPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCashier, setSelectedCashier] = useState<any>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isPerformanceDialogOpen, setIsPerformanceDialogOpen] = useState(false)
  const [newCashier, setNewCashier] = useState({
    name: "",
    email: "",
    store: "",
    shift: "",
  })

  // Filter cashiers based on search query
  const filteredCashiers = cashiers.filter(
    (cashier) =>
      cashier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cashier.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cashier.store.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700 border-green-200"
      case "Offline":
        return "bg-gray-100 text-gray-700 border-gray-200"
      case "Break":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return "text-green-600"
    if (performance >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  const handleCreateCashier = () => {
    toast({
      title: "Cashier Created",
      description: `${newCashier.name} has been added as a cashier.`,
    })
    setIsCreateDialogOpen(false)
    setNewCashier({ name: "", email: "", store: "", shift: "" })
  }

  const handleViewCashier = (cashier: any) => {
    setSelectedCashier(cashier)
    setIsViewDialogOpen(true)
  }

  const handleViewPerformance = (cashier: any) => {
    setSelectedCashier(cashier)
    setIsPerformanceDialogOpen(true)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Cashier Management</h1>
          <p className="text-gray-600">Monitor and manage cashier performance across all stores</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600" onClick={() => setIsCreateDialogOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" />
          Add Cashier
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Cashiers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{cashiers.length}</div>
            <div className="text-xs text-gray-500">Across all stores</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Now</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {cashiers.filter((c) => c.status === "Active").length}
            </div>
            <div className="text-xs text-gray-500">Currently working</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Today's Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              ₦{cashiers.reduce((sum, c) => sum + c.todaySales, 0).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Total across all cashiers</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(cashiers.reduce((sum, c) => sum + c.performance, 0) / cashiers.length)}%
            </div>
            <div className="text-xs text-gray-500">Performance score</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search cashiers..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Stores" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stores</SelectItem>
            <SelectItem value="main-store">Main Store</SelectItem>
            <SelectItem value="branch-store">Branch Store</SelectItem>
            <SelectItem value="mall-kiosk">Mall Kiosk</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="offline">Offline</SelectItem>
            <SelectItem value="break">On Break</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Cashier Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Cashiers ({filteredCashiers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Cashier</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Store</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Shift</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Today's Sales</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Performance</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCashiers.map((cashier) => (
                  <tr key={cashier.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div>
                        <div className="font-medium">{cashier.name}</div>
                        <div className="text-sm text-gray-500">{cashier.email}</div>
                      </div>
                    </td>
                    <td className="py-4">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {cashier.store}
                      </Badge>
                    </td>
                    <td className="py-4 text-sm">{cashier.shift}</td>
                    <td className="py-4">
                      <Badge className={`${getStatusColor(cashier.status)} text-xs`}>{cashier.status}</Badge>
                    </td>
                    <td className="py-4">
                      <div className="text-sm font-medium">₦{cashier.todaySales.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">{cashier.todayTransactions} transactions</div>
                    </td>
                    <td className="py-4">
                      <div className={`text-sm font-medium ${getPerformanceColor(cashier.performance)}`}>
                        {cashier.performance}%
                      </div>
                    </td>
                    <td className="py-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewCashier(cashier)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleViewPerformance(cashier)}>
                            <BarChart3 className="mr-2 h-4 w-4" />
                            Performance
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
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

      {/* Create Cashier Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Cashier</DialogTitle>
            <DialogDescription>Create a new cashier account for store operations</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={newCashier.name}
                onChange={(e) => setNewCashier({ ...newCashier, name: e.target.value })}
                placeholder="Enter full name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={newCashier.email}
                onChange={(e) => setNewCashier({ ...newCashier, email: e.target.value })}
                placeholder="Enter email address"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="store">Assigned Store *</Label>
              <Select
                value={newCashier.store}
                onValueChange={(value) => setNewCashier({ ...newCashier, store: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select store" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="main-store">Main Store</SelectItem>
                  <SelectItem value="branch-store">Branch Store</SelectItem>
                  <SelectItem value="mall-kiosk">Mall Kiosk</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="shift">Shift *</Label>
              <Select
                value={newCashier.shift}
                onValueChange={(value) => setNewCashier({ ...newCashier, shift: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select shift" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (8AM - 2PM)</SelectItem>
                  <SelectItem value="evening">Evening (2PM - 8PM)</SelectItem>
                  <SelectItem value="night">Night (8PM - 2AM)</SelectItem>
                  <SelectItem value="full-day">Full Day (8AM - 8PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateCashier} className="bg-orange-500 hover:bg-orange-600">
              Create Cashier
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Cashier Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Cashier Details</DialogTitle>
          </DialogHeader>
          {selectedCashier && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Name</Label>
                  <p className="text-sm">{selectedCashier.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Email</Label>
                  <p className="text-sm">{selectedCashier.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Store</Label>
                  <p className="text-sm">{selectedCashier.store}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Shift</Label>
                  <p className="text-sm">{selectedCashier.shift}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Status</Label>
                  <Badge className={`${getStatusColor(selectedCashier.status)} text-xs`}>
                    {selectedCashier.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Performance</Label>
                  <p className={`text-sm font-medium ${getPerformanceColor(selectedCashier.performance)}`}>
                    {selectedCashier.performance}%
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Today's Sales</Label>
                  <p className="text-sm font-medium">₦{selectedCashier.todaySales.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Today's Transactions</Label>
                  <p className="text-sm">{selectedCashier.todayTransactions}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Last Login</Label>
                  <p className="text-sm">{selectedCashier.lastLogin}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Created</Label>
                  <p className="text-sm">{selectedCashier.createdAt}</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Performance Dialog */}
      <Dialog open={isPerformanceDialogOpen} onOpenChange={setIsPerformanceDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Performance Analytics - {selectedCashier?.name}</DialogTitle>
          </DialogHeader>
          {selectedCashier && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-green-600">
                      ₦{selectedCashier.todaySales.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Today's Sales</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-blue-600">{selectedCashier.todayTransactions}</div>
                    <div className="text-sm text-gray-600">Transactions</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className={`text-2xl font-bold ${getPerformanceColor(selectedCashier.performance)}`}>
                      {selectedCashier.performance}%
                    </div>
                    <div className="text-sm text-gray-600">Performance</div>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-4">
                <h4 className="font-medium">Weekly Performance</h4>
                <div className="space-y-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                    <div key={day} className="flex items-center justify-between">
                      <span className="text-sm">{day}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${Math.random() * 100}%` }} />
                        </div>
                        <span className="text-sm w-12">₦{Math.floor(Math.random() * 50000).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPerformanceDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
