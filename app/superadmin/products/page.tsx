"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, MoreHorizontal, Eye, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Image from "next/image"

// Mock product data with admin/store relationships
const products = [
  {
    id: 1,
    name: "Coca-Cola 35cl",
    sku: "CC-001",
    category: "Beverages",
    price: 250,
    stock: 122,
    variants: 3,
    status: "Active",
    image: "/placeholder.svg?height=40&width=40",
    adminId: 1,
    adminName: "Sarah Johnson",
    store: "Main Store",
    channels: 1,
    lastUpdated: "2024-01-15",
  },
  {
    id: 2,
    name: "Chivita Juice 1L",
    sku: "CJ-002",
    category: "Beverages",
    price: 500,
    stock: 85,
    variants: 4,
    status: "Active",
    image: "/placeholder.svg?height=40&width=40",
    adminId: 2,
    adminName: "Michael Chen",
    store: "Branch Store",
    channels: 1,
    lastUpdated: "2024-01-14",
  },
  {
    id: 3,
    name: "Beef Sausage Roll",
    sku: "BS-003",
    category: "Food",
    price: 1200,
    stock: 37,
    variants: 2,
    status: "Low Stock",
    image: "/placeholder.svg?height=40&width=40",
    adminId: 1,
    adminName: "Sarah Johnson",
    store: "Main Store",
    channels: 1,
    lastUpdated: "2024-01-13",
  },
  {
    id: 4,
    name: "Premium Whisky",
    sku: "WH-004",
    category: "Alcohol",
    price: 5000,
    stock: 15,
    variants: 1,
    status: "Active",
    image: "/placeholder.svg?height=40&width=40",
    adminId: 3,
    adminName: "Jessica Williams",
    store: "Mall Kiosk",
    channels: 1,
    lastUpdated: "2024-01-12",
  },
  {
    id: 5,
    name: "Dettol Soap Bar",
    sku: "DS-005",
    category: "Toiletries",
    price: 350,
    stock: 0,
    variants: 2,
    status: "Out of Stock",
    image: "/placeholder.svg?height=40&width=40",
    adminId: 2,
    adminName: "Michael Chen",
    store: "Branch Store",
    channels: 1,
    lastUpdated: "2024-01-11",
  },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedStore, setSelectedStore] = useState("all")
  const [selectedAdmin, setSelectedAdmin] = useState("all")

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.adminName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || product.status === selectedStatus
    const matchesStore = selectedStore === "all" || product.store === selectedStore
    const matchesAdmin = selectedAdmin === "all" || product.adminName === selectedAdmin

    return matchesSearch && matchesCategory && matchesStatus && matchesStore && matchesAdmin
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100 text-xs">Active</Badge>
      case "Low Stock":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100 text-xs">
            Low Stock
          </Badge>
        )
      case "Out of Stock":
        return <Badge className="bg-red-100 text-red-800 border-red-200 hover:bg-red-100 text-xs">Out of Stock</Badge>
      default:
        return (
          <Badge variant="secondary" className="text-xs">
            {status}
          </Badge>
        )
    }
  }

  const handleDuplicateProduct = (product: any) => {
    toast({
      title: "Product Duplicated",
      description: `${product.name} has been duplicated successfully.`,
    })
  }

  const handleDeleteProduct = (product: any) => {
    toast({
      title: "Product Deleted",
      description: `${product.name} has been removed from ${product.store}.`,
      variant: "destructive",
    })
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
          <p className="text-sm text-gray-600 mt-1">Manage products across all stores and admins</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-sm bg-transparent">
            Export
          </Button>
          <Button variant="outline" size="sm" className="text-sm bg-transparent">
            Import
          </Button>
          <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white text-sm">
            <Plus className="mr-2 h-4 w-4" />
            Add product
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Total Products</div>
          <div className="text-2xl font-semibold">{products.length}</div>
          <div className="text-sm text-gray-500">Across all stores</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Active Products</div>
          <div className="text-2xl font-semibold text-green-600">
            {products.filter((p) => p.status === "Active").length}
          </div>
          <div className="text-sm text-gray-500">Currently available</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Low Stock Items</div>
          <div className="text-2xl font-semibold text-yellow-600">
            {products.filter((p) => p.status === "Low Stock").length}
          </div>
          <div className="text-sm text-gray-500">Need restocking</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Out of Stock</div>
          <div className="text-2xl font-semibold text-red-600">
            {products.filter((p) => p.status === "Out of Stock").length}
          </div>
          <div className="text-sm text-gray-500">Unavailable</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 mb-4 border-b border-gray-200">
        <button className="pb-3 text-sm font-medium text-gray-900 border-b-2 border-gray-900">All</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Active</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Low Stock</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Out of Stock</button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search products, SKU, or admin..."
            className="pl-10 text-sm border-gray-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-40 border-gray-300 text-sm">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Beverages">Beverages</SelectItem>
            <SelectItem value="Food">Food</SelectItem>
            <SelectItem value="Toiletries">Toiletries</SelectItem>
            <SelectItem value="Alcohol">Alcohol</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32 border-gray-300 text-sm">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Low Stock">Low Stock</SelectItem>
            <SelectItem value="Out of Stock">Out of Stock</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStore} onValueChange={setSelectedStore}>
          <SelectTrigger className="w-40 border-gray-300 text-sm">
            <SelectValue placeholder="Store" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stores</SelectItem>
            <SelectItem value="Main Store">Main Store</SelectItem>
            <SelectItem value="Branch Store">Branch Store</SelectItem>
            <SelectItem value="Mall Kiosk">Mall Kiosk</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedAdmin} onValueChange={setSelectedAdmin}>
          <SelectTrigger className="w-40 border-gray-300 text-sm">
            <SelectValue placeholder="Admin" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Admins</SelectItem>
            <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
            <SelectItem value="Michael Chen">Michael Chen</SelectItem>
            <SelectItem value="Jessica Williams">Jessica Williams</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-8 px-4 py-3">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Inventory
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Store/Admin
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <Image
                      className="h-10 w-10 rounded object-cover mr-3"
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={40}
                      height={40}
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.sku}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">{getStatusBadge(product.status)}</td>
                <td className="px-4 py-3">
                  <div className="text-sm text-gray-900">{product.stock} in stock</div>
                  <div className="text-xs text-gray-500">
                    ₦{product.price.toLocaleString()} • {product.variants} variants
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{product.category}</td>
                <td className="px-4 py-3">
                  <div className="text-sm text-gray-900">{product.store}</div>
                  <div className="text-xs text-gray-500">{product.adminName}</div>
                </td>
                <td className="px-4 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDuplicateProduct(product)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDeleteProduct(product)} className="text-red-600">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-gray-700">
          Showing <span className="font-medium">1</span> to{" "}
          <span className="font-medium">{filteredProducts.length}</span> of{" "}
          <span className="font-medium">{products.length}</span> results
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
