"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { User, Plus, Search, Gift } from "lucide-react"

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  loyaltyPoints: number
}

interface CustomerSelectorProps {
  selectedCustomer: Customer | null
  onCustomerSelect: (customer: Customer | null) => void
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "John Doe",
    phone: "+234 801 234 5678",
    email: "john.doe@email.com",
    loyaltyPoints: 150,
  },
  {
    id: "2",
    name: "Jane Smith",
    phone: "+234 802 345 6789",
    email: "jane.smith@email.com",
    loyaltyPoints: 320,
  },
  {
    id: "3",
    name: "Mike Johnson",
    phone: "+234 803 456 7890",
    email: "mike.johnson@email.com",
    loyaltyPoints: 75,
  },
]

export function CustomerSelector({ selectedCustomer, onCustomerSelect }: CustomerSelectorProps) {
  const [showDialog, setShowDialog] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showNewCustomerForm, setShowNewCustomerForm] = useState(false)
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    email: "",
  })

  const filteredCustomers = mockCustomers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleSelectCustomer = (customer: Customer) => {
    onCustomerSelect(customer)
    setShowDialog(false)
    setSearchQuery("")
  }

  const handleCreateCustomer = () => {
    const customer: Customer = {
      id: Date.now().toString(),
      ...newCustomer,
      loyaltyPoints: 0,
    }
    onCustomerSelect(customer)
    setShowDialog(false)
    setShowNewCustomerForm(false)
    setNewCustomer({ name: "", phone: "", email: "" })
  }

  return (
    <>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">Customer:</span>
            </div>
            <Button variant="outline" size="sm" onClick={() => setShowDialog(true)}>
              {selectedCustomer ? "Change" : "Select"}
            </Button>
          </div>
          {selectedCustomer ? (
            <div className="mt-2 p-2 bg-gray-50 rounded">
              <div className="font-medium">{selectedCustomer.name}</div>
              <div className="text-sm text-gray-600">{selectedCustomer.phone}</div>
              <div className="flex items-center gap-2 mt-1">
                <Gift className="h-3 w-3 text-purple-500" />
                <span className="text-xs text-purple-600">{selectedCustomer.loyaltyPoints} loyalty points</span>
              </div>
            </div>
          ) : (
            <div className="mt-2 text-sm text-gray-500">No customer selected (Walk-in)</div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Select Customer</DialogTitle>
            <DialogDescription>Choose an existing customer or create a new one</DialogDescription>
          </DialogHeader>

          {!showNewCustomerForm ? (
            <div className="space-y-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search customers..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline" onClick={() => setShowNewCustomerForm(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  New
                </Button>
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2">
                <div
                  className="p-3 border rounded cursor-pointer hover:bg-gray-50"
                  onClick={() => handleSelectCustomer(null as any)}
                >
                  <div className="font-medium">Walk-in Customer</div>
                  <div className="text-sm text-gray-500">No customer information required</div>
                </div>
                {filteredCustomers.map((customer) => (
                  <div
                    key={customer.id}
                    className="p-3 border rounded cursor-pointer hover:bg-gray-50"
                    onClick={() => handleSelectCustomer(customer)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{customer.name}</div>
                        <div className="text-sm text-gray-500">{customer.phone}</div>
                        <div className="text-sm text-gray-500">{customer.email}</div>
                      </div>
                      <Badge variant="outline" className="text-purple-600">
                        {customer.loyaltyPoints} pts
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={newCustomer.phone}
                  onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                  placeholder="Enter email address"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancel
            </Button>
            {showNewCustomerForm ? (
              <>
                <Button variant="outline" onClick={() => setShowNewCustomerForm(false)}>
                  Back
                </Button>
                <Button
                  onClick={handleCreateCustomer}
                  disabled={!newCustomer.name || !newCustomer.phone}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  Create Customer
                </Button>
              </>
            ) : null}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
