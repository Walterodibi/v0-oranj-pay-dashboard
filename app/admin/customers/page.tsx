"use client"

import { useState } from "react"
import { Search, UserPlus, Edit, Award, CreditCard, MapPin } from "lucide-react"
import { AdminHeader } from "@/components/admin/admin-header"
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
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/use-toast"

// Mock customer data
const customers = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+234 801 234 5678",
    address: "123 Lagos Street, Victoria Island, Lagos",
    loyaltyPoints: 1250,
    totalSpent: 45000,
    lastPurchase: "2024-01-15",
    status: "Active",
    tier: "Gold",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+234 802 345 6789",
    address: "456 Abuja Road, Garki, Abuja",
    loyaltyPoints: 850,
    totalSpent: 28000,
    lastPurchase: "2024-01-12",
    status: "Active",
    tier: "Silver",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@email.com",
    phone: "+234 803 456 7890",
    address: "789 Port Harcourt Avenue, GRA, Port Harcourt",
    loyaltyPoints: 2100,
    totalSpent: 75000,
    lastPurchase: "2024-01-14",
    status: "Active",
    tier: "Platinum",
  },
]

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isLoyaltyDialogOpen, setIsLoyaltyDialogOpen] = useState(false)
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  })

  // Filter customers based on search query
  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery),
  )

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "Gold":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Silver":
        return "bg-gray-100 text-gray-700 border-gray-200"
      default:
        return "bg-blue-100 text-blue-700 border-blue-200"
    }
  }

  const handleCreateCustomer = () => {
    // Add customer creation logic here
    toast({
      title: "Customer Created",
      description: `${newCustomer.name} has been added successfully.`,
    })
    setIsCreateDialogOpen(false)
    setNewCustomer({ name: "", email: "", phone: "", address: "" })
  }

  const handleEditCustomer = (customer: any) => {
    setSelectedCustomer(customer)
    setIsEditDialogOpen(true)
  }

  const handleLoyaltyPoints = (customer: any) => {
    setSelectedCustomer(customer)
    setIsLoyaltyDialogOpen(true)
  }

  return (
    <div className="flex flex-col w-full">
      <AdminHeader
        title="Customers"
        description="Manage your customers and their loyalty programs"
        actions={
          <Button className="bg-[#635BFF] hover:bg-[#635BFF]/90 text-white" onClick={() => setIsCreateDialogOpen(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Customer
          </Button>
        }
      />

      <div className="p-4 md:p-6 space-y-6 w-full">
        {/* Search and Stats */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search customers..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-4">
            <Card className="px-4 py-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#635BFF]">{customers.length}</div>
                <div className="text-xs text-muted-foreground">Total Customers</div>
              </div>
            </Card>
            <Card className="px-4 py-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {customers.filter((c) => c.status === "Active").length}
                </div>
                <div className="text-xs text-muted-foreground">Active</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Customers Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCustomers.map((customer) => (
            <Card key={customer.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{customer.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{customer.email}</p>
                  </div>
                  <Badge className={`${getTierColor(customer.tier)} text-xs`}>{customer.tier}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <CreditCard className="h-4 w-4 mr-2" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span className="truncate">{customer.address}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-[#635BFF]">{customer.loyaltyPoints}</div>
                    <div className="text-xs text-muted-foreground">Points</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-green-600">₦{customer.totalSpent.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Total Spent</div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleEditCustomer(customer)}
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleLoyaltyPoints(customer)}
                  >
                    <Award className="h-3 w-3 mr-1" />
                    Points
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Create Customer Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Customer</DialogTitle>
            <DialogDescription>Create a new customer profile</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={newCustomer.name}
                onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                placeholder="Enter customer's full name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={newCustomer.email}
                onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                placeholder="Enter email address"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                value={newCustomer.phone}
                onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={newCustomer.address}
                onChange={(e) => setNewCustomer({ ...newCustomer, address: e.target.value })}
                placeholder="Enter customer's address"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateCustomer} className="bg-[#635BFF] hover:bg-[#635BFF]/90">
              Create Customer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Customer Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Customer</DialogTitle>
            <DialogDescription>Update customer information</DialogDescription>
          </DialogHeader>
          {selectedCustomer && (
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Full Name</Label>
                <Input id="edit-name" defaultValue={selectedCustomer.name} placeholder="Enter customer's full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email Address</Label>
                <Input
                  id="edit-email"
                  type="email"
                  defaultValue={selectedCustomer.email}
                  placeholder="Enter email address"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Phone Number</Label>
                <Input id="edit-phone" defaultValue={selectedCustomer.phone} placeholder="Enter phone number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-address">Address</Label>
                <Textarea
                  id="edit-address"
                  defaultValue={selectedCustomer.address}
                  placeholder="Enter customer's address"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-tier">Customer Tier</Label>
                <Select defaultValue={selectedCustomer.tier}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bronze">Bronze</SelectItem>
                    <SelectItem value="Silver">Silver</SelectItem>
                    <SelectItem value="Gold">Gold</SelectItem>
                    <SelectItem value="Platinum">Platinum</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-[#635BFF] hover:bg-[#635BFF]/90">Update Customer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Loyalty Points Dialog */}
      <Dialog open={isLoyaltyDialogOpen} onOpenChange={setIsLoyaltyDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Manage Loyalty Points</DialogTitle>
            <DialogDescription>Add or deduct loyalty points for {selectedCustomer?.name}</DialogDescription>
          </DialogHeader>
          {selectedCustomer && (
            <div className="space-y-4 py-4">
              <div className="text-center p-4 bg-[#635BFF]/10 rounded-lg">
                <div className="text-2xl font-bold text-[#635BFF]">{selectedCustomer.loyaltyPoints}</div>
                <div className="text-sm text-muted-foreground">Current Points</div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="points-action">Action</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="add">Add Points</SelectItem>
                    <SelectItem value="deduct">Deduct Points</SelectItem>
                    <SelectItem value="set">Set Points</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="points-amount">Points Amount</Label>
                <Input id="points-amount" type="number" placeholder="Enter points amount" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="points-reason">Reason</Label>
                <Textarea id="points-reason" placeholder="Enter reason for points adjustment" rows={2} />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsLoyaltyDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-[#635BFF] hover:bg-[#635BFF]/90">Update Points</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
