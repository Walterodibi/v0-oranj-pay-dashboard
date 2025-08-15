"use client"

import { useState } from "react"
import { Search, UserPlus, Edit, MapPin, Phone, Car } from "lucide-react"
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
import { toast } from "@/components/ui/use-toast"

// Mock driver data
const drivers = [
  {
    id: 1,
    name: "Ahmed Hassan",
    email: "ahmed.hassan@email.com",
    phone: "+234 801 234 5678",
    vehicleType: "Motorcycle",
    vehicleNumber: "ABC-123-XY",
    status: "Available",
    rating: 4.8,
    totalDeliveries: 245,
    currentLocation: "Victoria Island, Lagos",
    joinedDate: "2023-06-15",
  },
  {
    id: 2,
    name: "Fatima Abubakar",
    email: "fatima.abubakar@email.com",
    phone: "+234 802 345 6789",
    vehicleType: "Car",
    vehicleNumber: "DEF-456-ZA",
    status: "On Delivery",
    rating: 4.9,
    totalDeliveries: 189,
    currentLocation: "Ikeja, Lagos",
    joinedDate: "2023-08-20",
  },
  {
    id: 3,
    name: "Emeka Okafor",
    email: "emeka.okafor@email.com",
    phone: "+234 803 456 7890",
    vehicleType: "Bicycle",
    vehicleNumber: "GHI-789-BC",
    status: "Offline",
    rating: 4.6,
    totalDeliveries: 156,
    currentLocation: "Surulere, Lagos",
    joinedDate: "2023-09-10",
  },
]

export default function DriversPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDriver, setSelectedDriver] = useState<any>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [newDriver, setNewDriver] = useState({
    name: "",
    email: "",
    phone: "",
    vehicleType: "",
    vehicleNumber: "",
  })

  // Filter drivers based on search query
  const filteredDrivers = drivers.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery) ||
      driver.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-700 border-green-200"
      case "On Delivery":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Offline":
        return "bg-gray-100 text-gray-700 border-gray-200"
      default:
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
    }
  }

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

  const handleCreateDriver = () => {
    // Add driver creation logic here
    toast({
      title: "Driver Added",
      description: `${newDriver.name} has been added successfully.`,
    })
    setIsCreateDialogOpen(false)
    setNewDriver({ name: "", email: "", phone: "", vehicleType: "", vehicleNumber: "" })
  }

  const handleEditDriver = (driver: any) => {
    setSelectedDriver(driver)
    setIsEditDialogOpen(true)
  }

  return (
    <div className="flex flex-col w-full">
      <AdminHeader
        title="Delivery Drivers"
        description="Manage your delivery drivers and their assignments"
        actions={
          <Button className="bg-[#635BFF] hover:bg-[#635BFF]/90 text-white" onClick={() => setIsCreateDialogOpen(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Driver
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
              placeholder="Search drivers..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-4">
            <Card className="px-4 py-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#635BFF]">{drivers.length}</div>
                <div className="text-xs text-muted-foreground">Total Drivers</div>
              </div>
            </Card>
            <Card className="px-4 py-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {drivers.filter((d) => d.status === "Available").length}
                </div>
                <div className="text-xs text-muted-foreground">Available</div>
              </div>
            </Card>
            <Card className="px-4 py-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {drivers.filter((d) => d.status === "On Delivery").length}
                </div>
                <div className="text-xs text-muted-foreground">On Delivery</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Drivers Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDrivers.map((driver) => (
            <Card key={driver.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg flex items-center">
                      <span className="mr-2 text-xl">{getVehicleIcon(driver.vehicleType)}</span>
                      {driver.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{driver.email}</p>
                  </div>
                  <Badge className={`${getStatusColor(driver.status)} text-xs`}>{driver.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>{driver.phone}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Car className="h-4 w-4 mr-2" />
                  <span>
                    {driver.vehicleType} - {driver.vehicleNumber}
                  </span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span className="truncate">{driver.currentLocation}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-yellow-600">⭐ {driver.rating}</div>
                    <div className="text-xs text-muted-foreground">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-[#635BFF]">{driver.totalDeliveries}</div>
                    <div className="text-xs text-muted-foreground">Deliveries</div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleEditDriver(driver)}
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    disabled={driver.status === "On Delivery"}
                  >
                    <MapPin className="h-3 w-3 mr-1" />
                    Assign
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Create Driver Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Driver</DialogTitle>
            <DialogDescription>Create a new delivery driver profile</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={newDriver.name}
                onChange={(e) => setNewDriver({ ...newDriver, name: e.target.value })}
                placeholder="Enter driver's full name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={newDriver.email}
                onChange={(e) => setNewDriver({ ...newDriver, email: e.target.value })}
                placeholder="Enter email address"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                value={newDriver.phone}
                onChange={(e) => setNewDriver({ ...newDriver, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicleType">Vehicle Type *</Label>
              <Select
                value={newDriver.vehicleType}
                onValueChange={(value) => setNewDriver({ ...newDriver, vehicleType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select vehicle type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Bicycle">🚲 Bicycle</SelectItem>
                  <SelectItem value="Motorcycle">🏍️ Motorcycle</SelectItem>
                  <SelectItem value="Car">🚗 Car</SelectItem>
                  <SelectItem value="Van">🚚 Van</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicleNumber">Vehicle Number *</Label>
              <Input
                id="vehicleNumber"
                value={newDriver.vehicleNumber}
                onChange={(e) => setNewDriver({ ...newDriver, vehicleNumber: e.target.value })}
                placeholder="Enter vehicle registration number"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateDriver} className="bg-[#635BFF] hover:bg-[#635BFF]/90">
              Add Driver
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Driver Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Driver</DialogTitle>
            <DialogDescription>Update driver information</DialogDescription>
          </DialogHeader>
          {selectedDriver && (
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Full Name</Label>
                <Input id="edit-name" defaultValue={selectedDriver.name} placeholder="Enter driver's full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email Address</Label>
                <Input
                  id="edit-email"
                  type="email"
                  defaultValue={selectedDriver.email}
                  placeholder="Enter email address"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Phone Number</Label>
                <Input id="edit-phone" defaultValue={selectedDriver.phone} placeholder="Enter phone number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-vehicleType">Vehicle Type</Label>
                <Select defaultValue={selectedDriver.vehicleType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bicycle">🚲 Bicycle</SelectItem>
                    <SelectItem value="Motorcycle">🏍️ Motorcycle</SelectItem>
                    <SelectItem value="Car">🚗 Car</SelectItem>
                    <SelectItem value="Van">🚚 Van</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-vehicleNumber">Vehicle Number</Label>
                <Input
                  id="edit-vehicleNumber"
                  defaultValue={selectedDriver.vehicleNumber}
                  placeholder="Enter vehicle registration number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select defaultValue={selectedDriver.status}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="On Delivery">On Delivery</SelectItem>
                    <SelectItem value="Offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-[#635BFF] hover:bg-[#635BFF]/90">Update Driver</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
