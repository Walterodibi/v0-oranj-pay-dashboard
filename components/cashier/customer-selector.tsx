"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { User, Plus, Search } from "lucide-react"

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
  { id: "1", name: "John Doe", phone: "+234 801 234 5678", email: "john@example.com", loyaltyPoints: 150 },
  { id: "2", name: "Jane Smith", phone: "+234 802 345 6789", email: "jane@example.com", loyaltyPoints: 320 },
  { id: "3", name: "Mike Johnson", phone: "+234 803 456 7890", email: "mike@example.com", loyaltyPoints: 75 },
]

export function CustomerSelector({ selectedCustomer, onCustomerSelect }: CustomerSelectorProps) {
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [customers] = useState<Customer[]>(mockCustomers)

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleCustomerSelect = (customer: Customer) => {
    onCustomerSelect(customer)
    setOpen(false)
  }

  return (
    <div className="mb-4">
      <Label className="text-sm font-medium mb-2 block">Customer</Label>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full justify-start bg-transparent">
            <User className="h-4 w-4 mr-2" />
            {selectedCustomer ? selectedCustomer.name : "Select Customer"}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select Customer</DialogTitle>
            <DialogDescription>Choose an existing customer or add a new one</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="max-h-60 overflow-y-auto space-y-2">
              {filteredCustomers.map((customer) => (
                <div
                  key={customer.id}
                  className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                  onClick={() => handleCustomerSelect(customer)}
                >
                  <div className="font-medium">{customer.name}</div>
                  <div className="text-sm text-gray-500">{customer.phone}</div>
                  <div className="text-xs text-orange-600">{customer.loyaltyPoints} points</div>
                </div>
              ))}
            </div>
            <Button className="w-full bg-transparent" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add New Customer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      {selectedCustomer && (
        <Button variant="ghost" size="sm" onClick={() => onCustomerSelect(null)} className="mt-2 text-xs">
          Clear Selection
        </Button>
      )}
    </div>
  )
}
