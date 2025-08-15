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

// Mock admin data with detailed relationships
const admins = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@oranjpay.com",
    role: "Store Manager",
    stores: ["Main Store"],
    status: "Active",
    lastLogin: "2024-01-15 10:30 AM",
    permissions: ["products", "inventory", "users", "analytics"],
    createdAt: "2023-06-15",
    totalProducts: 45,
    totalCustomers: 234,
    totalCashiers: 3,
    monthlyRevenue: 2450000,
    totalOrders: 156,
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.chen@oranjpay.com",
    role: "Regional Manager",
    stores: ["Branch Store", "Mall Kiosk"],
    status: "Active",
    lastLogin: "2024-01-15 09:15 AM",
    permissions: ["products", "inventory", "users", "analytics", "settings"],
    createdAt: "2023-08-20",
    totalProducts: 67,
    totalCustomers: 189,
    totalCashiers: 5,
    monthlyRevenue: 3200000,
    totalOrders: 203,
  },
  {
    id: 3,
    name: "Jessica Williams",
    email: "jessica.williams@oranjpay.com",
    role: "Assistant Manager",
    stores: ["Mall Kiosk"],
    status: "Inactive",
    lastLogin: "2024-01-10 02:45 PM",
    permissions: ["products", "inventory"],
    createdAt: "2023-09-10",
    totalProducts: 23,
    totalCustomers: 98,
    totalCashiers: 2,
    monthlyRevenue: 890000,
    totalOrders: 67,
  },
]

const availablePermissions = [
  { id: "products", label: "Product Management" },
  { id: "inventory", label: "Inventory Management" },
  { id: "users", label: "User Management" },
  { id: "analytics", label: "Analytics & Reports" },
  { id: "settings", label: "System Settings" },
  { id: "payments", label: "Payment Management" },
  { id: "customers", label: "Customer Management" },
]

export default function AdminManagementPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAdmin, setSelectedAdmin] = useState<any>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isAnalyticsDialogOpen, setIsAnalyticsDialogOpen] = useState(false)
  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    role: "",
    stores: [],
    permissions: [],
  })

  // Filter admins based on search query
  const filteredAdmins = admins.filter(
    (admin) =>
      admin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      admin.role.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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

  const handleCreateAdmin = () => {
    toast({
      title: "Admin Created",
      description: `${newAdmin.name} has been added as an admin.`,
    })
    setIsCreateDialogOpen(false)
    setNewAdmin({ name: "", email: "", role: "", stores: [], permissions: [] })
  }

  const handleEditAdmin = (admin: any) => {
    setSelectedAdmin(admin)
    setIsEditDialogOpen(true)
  }

  const handleViewAdmin = (admin: any) => {
    setSelectedAdmin(admin)
    setIsViewDialogOpen(true)
  }

  const handleViewAnalytics = (admin: any) => {
    setSelectedAdmin(admin)
    setIsAnalyticsDialogOpen(true)
  }

  const handleDeleteAdmin = (admin: any) => {
    toast({
      title: "Admin Deleted",
      description: `${admin.name} has been removed from the system.`,
      variant: "destructive",
    })
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Admin Management</h1>
          <p className="text-gray-600">Manage admin users and their permissions across all stores</p>
        </div>
        <Button className="bg-gray-900 hover:bg-gray-800 text-white" onClick={() => setIsCreateDialogOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" />
          Add Admin
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white border border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Admins</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{admins.length}</div>
            <div className="text-xs text-gray-500">Across all stores</div>
          </CardContent>
        </Card>
        <Card className="bg-white border border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Admins</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {admins.filter((a) => a.status === "Active").length}
            </div>
            <div className="text-xs text-gray-500">Currently online</div>
          </CardContent>
        </Card>
        <Card className="bg-white border border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Store Managers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {admins.filter((a) => a.role === "Store Manager").length}
            </div>
            <div className="text-xs text-gray-500">Managing individual stores</div>
          </CardContent>
        </Card>
        <Card className="bg-white border border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Regional Managers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {admins.filter((a) => a.role === "Regional Manager").length}
            </div>
            <div className="text-xs text-gray-500">Managing multiple stores</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search admins..."
            className="pl-10 border-gray-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select>
          <SelectTrigger className="w-40 border-gray-300">
            <SelectValue placeholder="All Roles" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="store-manager">Store Manager</SelectItem>
            <SelectItem value="regional-manager">Regional Manager</SelectItem>
            <SelectItem value="assistant-manager">Assistant Manager</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-32 border-gray-300">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Admin Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium">Admin Users ({filteredAdmins.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Admin
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stores
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Login
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAdmins.map((admin) => (
                <tr key={admin.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{admin.name}</div>
                      <div className="text-sm text-gray-500">{admin.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                      {admin.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      {admin.stores.length > 1 ? `${admin.stores.length} stores` : admin.stores[0]}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge className={`${getStatusColor(admin.status)} text-xs`}>{admin.status}</Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <div className="font-medium">₦{admin.monthlyRevenue.toLocaleString()}</div>
                      <div className="text-gray-500">{admin.totalOrders} orders</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{admin.lastLogin}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewAdmin(admin)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleViewAnalytics(admin)}>
                          <BarChart3 className="mr-2 h-4 w-4" />
                          View Analytics
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditAdmin(admin)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteAdmin(admin)} className="text-red-600">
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
      </div>

      {/* Create Admin Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add New Admin</DialogTitle>
            <DialogDescription>Create a new admin user with specific permissions and store access</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                  placeholder="Enter full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                  placeholder="Enter email address"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role *</Label>
              <Select value={newAdmin.role} onValueChange={(value) => setNewAdmin({ ...newAdmin, role: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="store-manager">Store Manager</SelectItem>
                  <SelectItem value="regional-manager">Regional Manager</SelectItem>
                  <SelectItem value="assistant-manager">Assistant Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Permissions</Label>
              <div className="grid grid-cols-2 gap-2">
                {availablePermissions.map((permission) => (
                  <div key={permission.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={permission.id}
                      className="rounded border-gray-300"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setNewAdmin({
                            ...newAdmin,
                            permissions: [...newAdmin.permissions, permission.id],
                          })
                        } else {
                          setNewAdmin({
                            ...newAdmin,
                            permissions: newAdmin.permissions.filter((p) => p !== permission.id),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={permission.id} className="text-sm">
                      {permission.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateAdmin} className="bg-gray-900 hover:bg-gray-800 text-white">
              Create Admin
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Admin Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Admin Details</DialogTitle>
          </DialogHeader>
          {selectedAdmin && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Name</Label>
                  <p className="text-sm">{selectedAdmin.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Email</Label>
                  <p className="text-sm">{selectedAdmin.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Role</Label>
                  <p className="text-sm">{selectedAdmin.role}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Status</Label>
                  <Badge className={`${getStatusColor(selectedAdmin.status)} text-xs`}>{selectedAdmin.status}</Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Assigned Stores</Label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedAdmin.stores.map((store: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {store}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Permissions</Label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedAdmin.permissions.map((permission: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs bg-green-50 text-green-700">
                      {availablePermissions.find((p) => p.id === permission)?.label}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Last Login</Label>
                  <p className="text-sm">{selectedAdmin.lastLogin}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Created</Label>
                  <p className="text-sm">{selectedAdmin.createdAt}</p>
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

      {/* Analytics Dialog */}
      <Dialog open={isAnalyticsDialogOpen} onOpenChange={setIsAnalyticsDialogOpen}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>Admin Analytics - {selectedAdmin?.name}</DialogTitle>
            <DialogDescription>Performance metrics and store management overview</DialogDescription>
          </DialogHeader>
          {selectedAdmin && (
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-blue-600">{selectedAdmin.totalProducts}</div>
                    <div className="text-sm text-gray-600">Products</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-green-600">{selectedAdmin.totalCustomers}</div>
                    <div className="text-sm text-gray-600">Customers</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-purple-600">{selectedAdmin.totalCashiers}</div>
                    <div className="text-sm text-gray-600">Cashiers</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-orange-600">{selectedAdmin.totalOrders}</div>
                    <div className="text-sm text-gray-600">Orders</div>
                  </CardContent>
                </Card>
              </div>
              <div>
                <h4 className="font-medium mb-3">Monthly Revenue</h4>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-3xl font-bold text-green-600">
                      ₦{selectedAdmin.monthlyRevenue.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">This month's total revenue</div>
                  </CardContent>
                </Card>
              </div>
              <div>
                <h4 className="font-medium mb-3">Store Performance</h4>
                <div className="space-y-2">
                  {selectedAdmin.stores.map((store: string, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <span className="font-medium">{store}</span>
                      <div className="flex items-center gap-4 text-sm">
                        <span>
                          Revenue: ₦
                          {Math.floor(selectedAdmin.monthlyRevenue / selectedAdmin.stores.length).toLocaleString()}
                        </span>
                        <span>Orders: {Math.floor(selectedAdmin.totalOrders / selectedAdmin.stores.length)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAnalyticsDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
