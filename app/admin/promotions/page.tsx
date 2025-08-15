"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, Calendar, Percent, Gift, Tag } from "lucide-react"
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
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/use-toast"

// Mock promotions data
const promotions = [
  {
    id: 1,
    name: "New Year Sale",
    type: "Percentage",
    value: 20,
    code: "NEWYEAR2024",
    description: "20% off on all items",
    startDate: "2024-01-01",
    endDate: "2024-01-31",
    status: "Active",
    usageLimit: 1000,
    usageCount: 245,
    minOrderAmount: 5000,
  },
  {
    id: 2,
    name: "Free Delivery",
    type: "Fixed Amount",
    value: 1000,
    code: "FREEDEL",
    description: "Free delivery on orders above ₦10,000",
    startDate: "2024-01-15",
    endDate: "2024-02-15",
    status: "Active",
    usageLimit: 500,
    usageCount: 89,
    minOrderAmount: 10000,
  },
  {
    id: 3,
    name: "Student Discount",
    type: "Percentage",
    value: 15,
    code: "STUDENT15",
    description: "15% discount for students",
    startDate: "2023-12-01",
    endDate: "2024-01-10",
    status: "Expired",
    usageLimit: 200,
    usageCount: 156,
    minOrderAmount: 2000,
  },
]

export default function PromotionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPromotion, setSelectedPromotion] = useState<any>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [newPromotion, setNewPromotion] = useState({
    name: "",
    type: "Percentage",
    value: "",
    code: "",
    description: "",
    startDate: "",
    endDate: "",
    usageLimit: "",
    minOrderAmount: "",
  })

  // Filter promotions based on search query
  const filteredPromotions = promotions.filter(
    (promotion) =>
      promotion.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      promotion.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      promotion.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700 border-green-200"
      case "Expired":
        return "bg-red-100 text-red-700 border-red-200"
      case "Scheduled":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Percentage":
        return <Percent className="h-4 w-4" />
      case "Fixed Amount":
        return <Tag className="h-4 w-4" />
      default:
        return <Gift className="h-4 w-4" />
    }
  }

  const handleCreatePromotion = () => {
    // Add promotion creation logic here
    toast({
      title: "Promotion Created",
      description: `${newPromotion.name} has been created successfully.`,
    })
    setIsCreateDialogOpen(false)
    setNewPromotion({
      name: "",
      type: "Percentage",
      value: "",
      code: "",
      description: "",
      startDate: "",
      endDate: "",
      usageLimit: "",
      minOrderAmount: "",
    })
  }

  const handleEditPromotion = (promotion: any) => {
    setSelectedPromotion(promotion)
    setIsEditDialogOpen(true)
  }

  return (
    <div className="flex flex-col w-full">
      <AdminHeader
        title="Promotions & Discounts"
        description="Manage your promotional campaigns and discount codes"
        actions={
          <Button className="bg-[#635BFF] hover:bg-[#635BFF]/90 text-white" onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create Promotion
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
              placeholder="Search promotions..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-4">
            <Card className="px-4 py-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#635BFF]">{promotions.length}</div>
                <div className="text-xs text-muted-foreground">Total Promotions</div>
              </div>
            </Card>
            <Card className="px-4 py-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {promotions.filter((p) => p.status === "Active").length}
                </div>
                <div className="text-xs text-muted-foreground">Active</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Promotions Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPromotions.map((promotion) => (
            <Card key={promotion.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg flex items-center">
                      {getTypeIcon(promotion.type)}
                      <span className="ml-2">{promotion.name}</span>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{promotion.description}</p>
                  </div>
                  <Badge className={`${getStatusColor(promotion.status)} text-xs`}>{promotion.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-[#635BFF]/10 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-[#635BFF]">
                    {promotion.type === "Percentage" ? `${promotion.value}%` : `₦${promotion.value.toLocaleString()}`}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Code: <span className="font-mono font-semibold">{promotion.code}</span>
                  </div>
                </div>

                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>
                    {promotion.startDate} - {promotion.endDate}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-green-600">{promotion.usageCount}</div>
                    <div className="text-xs text-muted-foreground">Used</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-[#635BFF]">{promotion.usageLimit}</div>
                    <div className="text-xs text-muted-foreground">Limit</div>
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">
                  Min. Order: ₦{promotion.minOrderAmount.toLocaleString()}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleEditPromotion(promotion)}
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                  >
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Create Promotion Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create New Promotion</DialogTitle>
            <DialogDescription>Set up a new promotional campaign or discount code</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Promotion Name *</Label>
                <Input
                  id="name"
                  value={newPromotion.name}
                  onChange={(e) => setNewPromotion({ ...newPromotion, name: e.target.value })}
                  placeholder="Enter promotion name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">Promo Code *</Label>
                <Input
                  id="code"
                  value={newPromotion.code}
                  onChange={(e) => setNewPromotion({ ...newPromotion, code: e.target.value.toUpperCase() })}
                  placeholder="Enter promo code"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newPromotion.description}
                onChange={(e) => setNewPromotion({ ...newPromotion, description: e.target.value })}
                placeholder="Enter promotion description"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Discount Type *</Label>
                <Select
                  value={newPromotion.type}
                  onValueChange={(value) => setNewPromotion({ ...newPromotion, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Percentage">Percentage (%)</SelectItem>
                    <SelectItem value="Fixed Amount">Fixed Amount (₦)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="value">Discount Value * {newPromotion.type === "Percentage" ? "(%)" : "(₦)"}</Label>
                <Input
                  id="value"
                  type="number"
                  value={newPromotion.value}
                  onChange={(e) => setNewPromotion({ ...newPromotion, value: e.target.value })}
                  placeholder={newPromotion.type === "Percentage" ? "Enter percentage" : "Enter amount"}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date *</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={newPromotion.startDate}
                  onChange={(e) => setNewPromotion({ ...newPromotion, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date *</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={newPromotion.endDate}
                  onChange={(e) => setNewPromotion({ ...newPromotion, endDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="usageLimit">Usage Limit</Label>
                <Input
                  id="usageLimit"
                  type="number"
                  value={newPromotion.usageLimit}
                  onChange={(e) => setNewPromotion({ ...newPromotion, usageLimit: e.target.value })}
                  placeholder="Enter usage limit"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="minOrderAmount">Minimum Order Amount (₦)</Label>
                <Input
                  id="minOrderAmount"
                  type="number"
                  value={newPromotion.minOrderAmount}
                  onChange={(e) => setNewPromotion({ ...newPromotion, minOrderAmount: e.target.value })}
                  placeholder="Enter minimum order amount"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreatePromotion} className="bg-[#635BFF] hover:bg-[#635BFF]/90">
              Create Promotion
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Promotion Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Promotion</DialogTitle>
            <DialogDescription>Update promotion details</DialogDescription>
          </DialogHeader>
          {selectedPromotion && (
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Promotion Name</Label>
                  <Input id="edit-name" defaultValue={selectedPromotion.name} placeholder="Enter promotion name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-code">Promo Code</Label>
                  <Input id="edit-code" defaultValue={selectedPromotion.code} placeholder="Enter promo code" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  defaultValue={selectedPromotion.description}
                  placeholder="Enter promotion description"
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-type">Discount Type</Label>
                  <Select defaultValue={selectedPromotion.type}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Percentage">Percentage (%)</SelectItem>
                      <SelectItem value="Fixed Amount">Fixed Amount (₦)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-value">Discount Value</Label>
                  <Input
                    id="edit-value"
                    type="number"
                    defaultValue={selectedPromotion.value}
                    placeholder="Enter discount value"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-startDate">Start Date</Label>
                  <Input id="edit-startDate" type="date" defaultValue={selectedPromotion.startDate} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-endDate">End Date</Label>
                  <Input id="edit-endDate" type="date" defaultValue={selectedPromotion.endDate} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-usageLimit">Usage Limit</Label>
                  <Input
                    id="edit-usageLimit"
                    type="number"
                    defaultValue={selectedPromotion.usageLimit}
                    placeholder="Enter usage limit"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-minOrderAmount">Minimum Order Amount (₦)</Label>
                  <Input
                    id="edit-minOrderAmount"
                    type="number"
                    defaultValue={selectedPromotion.minOrderAmount}
                    placeholder="Enter minimum order amount"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="edit-active" defaultChecked={selectedPromotion.status === "Active"} />
                <Label htmlFor="edit-active">Active</Label>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-[#635BFF] hover:bg-[#635BFF]/90">Update Promotion</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
