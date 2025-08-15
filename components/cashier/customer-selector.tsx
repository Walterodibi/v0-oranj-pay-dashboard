"use client"

import { useState } from "react"
import { Search, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

// Mock customer data (would come from admin system)
const customers = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+234 801 234 5678",
    loyaltyPoints: 1250,
    tier: "Gold",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+234 802 345 6789",
    loyaltyPoints: 850,
    tier: "Silver",
  },
]

interface CustomerSelectorProps {
  isOpen: boolean
  onClose: () => void
  onSelectCustomer: (customer: any) => void
  selectedCustomer?: any
}

export function CustomerSelector({ isOpen, onClose, onSelectCustomer, selectedCustomer }: CustomerSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery),
  )

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return "bg-purple-100 text-purple-700"
      case "Gold":
        return "bg-yellow-100 text-yellow-700"
      case "Silver":
        return "bg-gray-100 text-gray-700"
      default:
        return "bg-blue-100 text-blue-700"
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Select Customer</DialogTitle>
            <DialogDescription>Choose a customer for this transaction</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search customers..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                New
              </Button>
            </div>

            <div className="max-h-[300px] overflow-y-auto space-y-2">
              {filteredCustomers.map((customer) => (
                <div
                  key={customer.id}
                  className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedCustomer?.id === customer.id ? "border-[#635bff] bg-[#635bff]/5" : ""
                  }`}
                  onClick={() => {
                    onSelectCustomer(customer)
                    onClose()
                  }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">{customer.name}</div>
                      <div className="text-sm text-muted-foreground">{customer.email}</div>
                      <div className="text-sm text-muted-foreground">{customer.phone}</div>
                    </div>
                    <div className="text-right">
                      <Badge className={`${getTierColor(customer.tier)} text-xs mb-1`}>{customer.tier}</Badge>
                      <div className="text-sm font-medium text-[#635bff]">{customer.loyaltyPoints} pts</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {selectedCustomer && (
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-sm text-muted-foreground">Selected:</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{selectedCustomer.name}</span>
                  <Button variant="ghost" size="sm" onClick={() => onSelectCustomer(null)}>
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Quick Create Customer Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Quick Add Customer</DialogTitle>
            <DialogDescription>Add a new customer quickly</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="quick-name">Name *</Label>
              <Input id="quick-name" placeholder="Customer name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quick-phone">Phone *</Label>
              <Input id="quick-phone" placeholder="Phone number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quick-email">Email (Optional)</Label>
              <Input id="quick-email" type="email" placeholder="Email address" />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-[#635bff] hover:bg-[#635bff]/90" onClick={() => setIsCreateDialogOpen(false)}>
              Add Customer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
