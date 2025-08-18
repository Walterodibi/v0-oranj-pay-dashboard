"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { User, Search, Plus, Star } from "lucide-react"

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  loyaltyPoints: number
  totalOrders: number
}

const customers: Customer[] = [
  {
    id: "1",
    name: "John Doe",
    phone: "+234 801 234 5678",
    email: "john@example.com",
    loyaltyPoints: 150,
    totalOrders: 12,
  },
  {
    id: "2",
    name: "Jane Smith",
    phone: "+234 802 345 6789",
    email: "jane@example.com",
    loyaltyPoints: 89,
    totalOrders: 8,
  },
  {
    id: "3",
    name: "Mike Johnson",
    phone: "+234 803 456 7890",
    email: "mike@example.com",
    loyaltyPoints: 234,
    totalOrders: 18,
  },
]

interface CustomerSelectorProps {
  selectedCustomer: Customer | null
  onCustomerSelect: (customer: Customer | null) => void
}

export function CustomerSelector({ selectedCustomer, onCustomerSelect }: CustomerSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleCustomerSelect = (customer: Customer) => {
    onCustomerSelect(customer)
    setIsOpen(false)
  }

  return (
    <div className="mb-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full justify-start bg-transparent">
            {selectedCustomer ? (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{selectedCustomer.name}</span>
                </div>
                <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                  {selectedCustomer.loyaltyPoints} pts
                </Badge>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Select Customer</span>
              </div>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Select Customer</DialogTitle>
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

            <div className="space-y-2 max-h-60 overflow-y-auto">
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                onClick={() => handleCustomerSelect(null)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Walk-in Customer
              </Button>

              {filteredCustomers.map((customer) => (
                <Card
                  key={customer.id}
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => handleCustomerSelect(customer)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-sm text-gray-500">{customer.phone}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-orange-600">
                          <Star className="h-3 w-3" />
                          <span className="text-sm font-medium">{customer.loyaltyPoints}</span>
                        </div>
                        <p className="text-xs text-gray-500">{customer.totalOrders} orders</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {selectedCustomer && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onCustomerSelect(null)}
          className="mt-2 text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          Remove Customer
        </Button>
      )}
    </div>
  )
}
