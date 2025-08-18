"use client"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Truck } from "lucide-react"

interface DeliveryAssignmentProps {
  selectedDriver: string
  onDriverSelect: (driver: string) => void
}

const mockDrivers = [
  { id: "1", name: "Ahmed Hassan", vehicle: "Motorcycle", status: "available" },
  { id: "2", name: "Kemi Adebayo", vehicle: "Van", status: "available" },
  { id: "3", name: "Chidi Okafor", vehicle: "Motorcycle", status: "busy" },
  { id: "4", name: "Fatima Yusuf", vehicle: "Car", status: "available" },
]

export function DeliveryAssignment({ selectedDriver, onDriverSelect }: DeliveryAssignmentProps) {
  const availableDrivers = mockDrivers.filter((driver) => driver.status === "available")

  return (
    <div className="mb-4">
      <Label className="text-sm font-medium mb-2 block">Delivery Driver (Optional)</Label>
      <Select value={selectedDriver} onValueChange={onDriverSelect}>
        <SelectTrigger>
          <div className="flex items-center">
            <Truck className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Assign driver for delivery" />
          </div>
        </SelectTrigger>
        <SelectContent>
          {availableDrivers.map((driver) => (
            <SelectItem key={driver.id} value={driver.id}>
              <div className="flex items-center justify-between w-full">
                <span>{driver.name}</span>
                <span className="text-xs text-gray-500 ml-2">({driver.vehicle})</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {selectedDriver && (
        <Button variant="ghost" size="sm" onClick={() => onDriverSelect("")} className="mt-2 text-xs">
          Clear Assignment
        </Button>
      )}
    </div>
  )
}
