"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Truck, MapPin, Phone } from "lucide-react"

interface Driver {
  id: string
  name: string
  phone: string
  vehicle: string
  status: "available" | "busy" | "offline"
  currentLocation: string
}

const drivers: Driver[] = [
  {
    id: "1",
    name: "Ahmed Musa",
    phone: "+234 801 111 2222",
    vehicle: "Honda CG 125",
    status: "available",
    currentLocation: "Victoria Island",
  },
  {
    id: "2",
    name: "Emeka Okafor",
    phone: "+234 802 333 4444",
    vehicle: "Bajaj Boxer",
    status: "available",
    currentLocation: "Ikeja",
  },
  {
    id: "3",
    name: "Fatima Ali",
    phone: "+234 803 555 6666",
    vehicle: "TVS Apache",
    status: "busy",
    currentLocation: "Lekki",
  },
]

interface DeliveryAssignmentProps {
  assignedDriver: Driver | null
  onDriverAssign: (driver: Driver | null) => void
}

export function DeliveryAssignment({ assignedDriver, onDriverAssign }: DeliveryAssignmentProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleDriverAssign = (driver: Driver) => {
    onDriverAssign(driver)
    setIsOpen(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-700"
      case "busy":
        return "bg-yellow-100 text-yellow-700"
      case "offline":
        return "bg-gray-100 text-gray-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="mb-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full justify-start bg-transparent">
            {assignedDriver ? (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4" />
                  <span>{assignedDriver.name}</span>
                </div>
                <Badge variant="secondary" className={getStatusColor(assignedDriver.status)}>
                  {assignedDriver.status}
                </Badge>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                <span>Assign Delivery Driver</span>
              </div>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Assign Delivery Driver</DialogTitle>
          </DialogHeader>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {drivers.map((driver) => (
              <Card
                key={driver.id}
                className={`cursor-pointer hover:bg-gray-50 ${driver.status !== "available" ? "opacity-60" : ""}`}
                onClick={() => driver.status === "available" && handleDriverAssign(driver)}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{driver.name}</p>
                        <Badge variant="secondary" className={getStatusColor(driver.status)}>
                          {driver.status}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Phone className="h-3 w-3" />
                          <span>{driver.phone}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Truck className="h-3 w-3" />
                          <span>{driver.vehicle}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <MapPin className="h-3 w-3" />
                          <span>{driver.currentLocation}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {assignedDriver && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDriverAssign(null)}
          className="mt-2 text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          Remove Driver
        </Button>
      )}
    </div>
  )
}
