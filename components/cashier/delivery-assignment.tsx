"use client"

import { useState } from "react"
import { Truck, MapPin, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"

// Mock driver data (would come from admin system)
const availableDrivers = [
  {
    id: 1,
    name: "Ahmed Hassan",
    phone: "+234 801 234 5678",
    vehicleType: "Motorcycle",
    vehicleNumber: "ABC-123-XY",
    rating: 4.8,
    currentLocation: "Victoria Island, Lagos",
    estimatedTime: "15 mins",
  },
  {
    id: 2,
    name: "Fatima Abubakar",
    phone: "+234 802 345 6789",
    vehicleType: "Car",
    vehicleNumber: "DEF-456-ZA",
    rating: 4.9,
    currentLocation: "Ikeja, Lagos",
    estimatedTime: "25 mins",
  },
]

interface DeliveryAssignmentProps {
  isOpen: boolean
  onClose: () => void
  onAssignDriver: (driver: any, deliveryDetails: any) => void
  customerAddress?: string
  orderTotal: number
}

export function DeliveryAssignment({
  isOpen,
  onClose,
  onAssignDriver,
  customerAddress,
  orderTotal,
}: DeliveryAssignmentProps) {
  const [selectedDriver, setSelectedDriver] = useState<any>(null)
  const [deliveryNotes, setDeliveryNotes] = useState("")
  const [deliveryFee, setDeliveryFee] = useState(1000)

  const getVehicleIcon = (vehicleType: string) => {
    switch (vehicleType) {
      case "Car":
        return "🚗"
      case "Motorcycle":
        return "🏍️"
      case "Bicycle":
        return "🚲"
      default:
        return "🚚"
    }
  }

  const handleAssign = () => {
    if (selectedDriver) {
      onAssignDriver(selectedDriver, {
        deliveryFee,
        deliveryNotes,
        customerAddress,
        estimatedTime: selectedDriver.estimatedTime,
      })
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Assign Delivery Driver</DialogTitle>
          <DialogDescription>Select an available driver for this delivery</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Delivery Details */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Delivery Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{customerAddress || "No address provided"}</span>
              </div>
              <div className="flex items-center">
                <Truck className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>Order Total: ₦{orderTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Driver Selection */}
          <div className="space-y-3">
            <Label>Available Drivers</Label>
            <div className="grid gap-3 max-h-[300px] overflow-y-auto">
              {availableDrivers.map((driver) => (
                <div
                  key={driver.id}
                  className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedDriver?.id === driver.id ? "border-[#635bff] bg-[#635bff]/5" : ""
                  }`}
                  onClick={() => setSelectedDriver(driver)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center mb-1">
                        <span className="text-lg mr-2">{getVehicleIcon(driver.vehicleType)}</span>
                        <span className="font-medium">{driver.name}</span>
                        <Badge variant="outline" className="ml-2 text-xs">
                          ⭐ {driver.rating}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div className="flex items-center">
                          <Phone className="h-3 w-3 mr-1" />
                          {driver.phone}
                        </div>
                        <div className="flex items-center">
                          <Truck className="h-3 w-3 mr-1" />
                          {driver.vehicleType} - {driver.vehicleNumber}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {driver.currentLocation}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-sm text-green-600">
                        <Clock className="h-3 w-3 mr-1" />
                        {driver.estimatedTime}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Fee */}
          <div className="space-y-2">
            <Label htmlFor="delivery-fee">Delivery Fee (₦)</Label>
            <Select value={deliveryFee.toString()} onValueChange={(value) => setDeliveryFee(Number(value))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="500">₦500 - Local delivery</SelectItem>
                <SelectItem value="1000">₦1,000 - Standard delivery</SelectItem>
                <SelectItem value="1500">₦1,500 - Express delivery</SelectItem>
                <SelectItem value="2000">₦2,000 - Premium delivery</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Delivery Notes */}
          <div className="space-y-2">
            <Label htmlFor="delivery-notes">Delivery Notes (Optional)</Label>
            <Textarea
              id="delivery-notes"
              placeholder="Special instructions for the driver..."
              value={deliveryNotes}
              onChange={(e) => setDeliveryNotes(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button className="bg-[#635bff] hover:bg-[#635bff]/90" onClick={handleAssign} disabled={!selectedDriver}>
            Assign Driver
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
