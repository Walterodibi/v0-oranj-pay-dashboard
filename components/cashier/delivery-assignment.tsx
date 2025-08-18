"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Truck, User } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface DeliveryAssignmentProps {
  open: boolean
  onClose: () => void
  order: any
}

const mockDrivers = [
  {
    id: "1",
    name: "Ahmed Hassan",
    phone: "+234 801 234 5678",
    vehicle: "Honda CRV - ABC123XY",
    status: "Available",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Kemi Adebayo",
    phone: "+234 802 345 6789",
    vehicle: "Toyota Corolla - XYZ789AB",
    status: "Available",
    rating: 4.9,
  },
  {
    id: "3",
    name: "Ibrahim Musa",
    phone: "+234 803 456 7890",
    vehicle: "Bajaj Boxer - DEF456GH",
    status: "Busy",
    rating: 4.6,
  },
]

export function DeliveryAssignment({ open, onClose, order }: DeliveryAssignmentProps) {
  const [selectedDriver, setSelectedDriver] = useState("")
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [deliveryNotes, setDeliveryNotes] = useState("")
  const [estimatedTime, setEstimatedTime] = useState("30")
  const [processing, setProcessing] = useState(false)

  const availableDrivers = mockDrivers.filter((driver) => driver.status === "Available")

  const handleAssignDelivery = async () => {
    if (!selectedDriver || !deliveryAddress) {
      toast({
        title: "Missing Information",
        description: "Please select a driver and enter delivery address",
        variant: "destructive",
      })
      return
    }

    setProcessing(true)

    // Simulate assignment processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const driver = mockDrivers.find((d) => d.id === selectedDriver)

    toast({
      title: "Delivery Assigned",
      description: `Order assigned to ${driver?.name}. Estimated delivery: ${estimatedTime} minutes`,
    })

    setProcessing(false)
    onClose()

    // Reset form
    setSelectedDriver("")
    setDeliveryAddress("")
    setDeliveryNotes("")
    setEstimatedTime("30")
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Assign Delivery
          </DialogTitle>
          <DialogDescription>Assign this order to a delivery driver</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Summary */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Order Total:</span>
                  <span className="font-medium">₦{order.total?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Items:</span>
                  <span className="font-medium">{order.items?.length} items</span>
                </div>
                {order.customer && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Customer:</span>
                    <span className="font-medium">{order.customer.name}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Delivery Address */}
          <div>
            <Label htmlFor="address">Delivery Address *</Label>
            <Input
              id="address"
              placeholder="Enter full delivery address"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              className="mt-1"
            />
          </div>

          {/* Driver Selection */}
          <div>
            <Label>Select Driver *</Label>
            <Select value={selectedDriver} onValueChange={setSelectedDriver}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Choose an available driver" />
              </SelectTrigger>
              <SelectContent>
                {availableDrivers.map((driver) => (
                  <SelectItem key={driver.id} value={driver.id}>
                    <div className="flex items-center gap-2">
                      <div>
                        <div className="font-medium">{driver.name}</div>
                        <div className="text-xs text-gray-500">{driver.vehicle}</div>
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        ⭐ {driver.rating}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {availableDrivers.length === 0 && (
              <p className="text-sm text-red-600 mt-1">No drivers available at the moment</p>
            )}
          </div>

          {/* Estimated Delivery Time */}
          <div>
            <Label htmlFor="time">Estimated Delivery Time (minutes)</Label>
            <Select value={estimatedTime} onValueChange={setEstimatedTime}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="90">1.5 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Delivery Notes */}
          <div>
            <Label htmlFor="notes">Delivery Notes (Optional)</Label>
            <Input
              id="notes"
              placeholder="Special instructions for the driver"
              value={deliveryNotes}
              onChange={(e) => setDeliveryNotes(e.target.value)}
              className="mt-1"
            />
          </div>

          {/* Selected Driver Info */}
          {selectedDriver && (
            <Card>
              <CardContent className="p-4">
                {(() => {
                  const driver = mockDrivers.find((d) => d.id === selectedDriver)
                  return (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{driver?.name}</div>
                        <div className="text-sm text-gray-500">{driver?.phone}</div>
                        <div className="text-sm text-gray-500">{driver?.vehicle}</div>
                      </div>
                      <Badge variant="outline">⭐ {driver?.rating}</Badge>
                    </div>
                  )
                })()}
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={processing}>
            Cancel
          </Button>
          <Button
            onClick={handleAssignDelivery}
            disabled={processing || !selectedDriver || !deliveryAddress || availableDrivers.length === 0}
            className="bg-orange-500 hover:bg-orange-600"
          >
            {processing ? "Assigning..." : "Assign Delivery"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
