"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, MoreHorizontal, Package, Eye, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Image from "next/image"

// Mock product data from all stores
const products = [
  {
    id: 1,
    name: "Coca-Cola",
    sku: "CC-001",
    category: "Drinks",
    price: 250,
    stock: 122,
    stores: ["Main Store", "Branch Store"],
    status: "Active",
    image: "/products/coca-cola.png",
    lastUpdated: "2024-01-15",
  },
  {
    id: 2,
    name: "Chivita Juice",
    sku: "CJ-002",
    category: "Drinks",
    price: 500,
    stock: 85,
    stores: ["Main Store", "Mall Kiosk"],
    status: "Active",
    image: "/products/juice-chivita.png",
    lastUpdated: "2024-01-14",
  },
  {
    id: 3,
    name: "Beef Sausage",
    sku: "BS-003",
    category: "Food",
    price: 1200,
    stock: 37,
    stores: ["Branch Store"],
    status: "Low Stock",
    image: "/products/beef-sausage.png",
    lastUpdated: "2024-01-13",
  },
  {
    id: 4,
    name: "Whisky",
    sku: "WH-004",
    category: "Alcohol",
    price: 5000,
    stock: 15,
    stores: ["Main Store"],
    status: "Active",
    image: "/products/whisky.png",
    lastUpdated: "2024-01-12",
  },
  {
    id: 5,
    name: "Dettol Soap",
    sku: "DS-005",
    category: "Toiletries",
    price: 350,
    stock: 0,
    stores: ["Mall Kiosk"],
    status: "Out of Stock",
    image: "/products/dettol.png",
    lastUpdated: "2024-01-11",
  },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedStore, setSelectedStore] = useState("all")

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || product.status === selectedStatus
    const matchesStore = selectedStore === "all" || product.stores.includes(selectedStore)

    return matchesSearch && matchesCategory && matchesStatus && matchesStore
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700 border-green-200"
      case "Low Stock":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Out of Stock":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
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
      description: `${product.name} has been removed from all stores.`,
      variant: "destructive",
    })
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Products</h1>
          <p className="text-gray-600">Manage products across all stores from one central location</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600">
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
            <div className="text-xs text-gray-500">Across all stores</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {products.filter((p) => p.status === "Active").length}
            </div>
            <div className="text-xs text-gray-500">Available for sale</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {products.filter((p) => p.status === "Low Stock").length}
            </div>
            <div className="text-xs text-gray-500">Need restocking</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Out of Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {products.filter((p) => p.status === "Out of Stock").length}
            </div>
            <div className="text-xs text-gray-500">Require immediate attention</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search products..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Drinks">Drinks</SelectItem>
            <SelectItem value="Food">Food</SelectItem>
            <SelectItem value="Toiletries">Toiletries</SelectItem>
            <SelectItem value="Alcohol">Alcohol</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32">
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
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Store" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stores</SelectItem>
            <SelectItem value="Main Store">Main Store</SelectItem>
            <SelectItem value="Branch Store">Branch Store</SelectItem>
            <SelectItem value="Mall Kiosk">Mall Kiosk</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Products ({filteredProducts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Product</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">SKU</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Category</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Price</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Stock</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Stores</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 relative rounded-md overflow-hidden bg-gray-100">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-gray-500">Updated {product.lastUpdated}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-sm font-mono">{product.sku}</td>
                    <td className="py-4">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {product.category}
                      </Badge>
                    </td>
                    <td className="py-4 font-medium">₦{product.price.toLocaleString()}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-1">
                        <Package className="h-3 w-3 text-gray-400" />
                        <span className="text-sm">{product.stock}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="text-sm">
                        {product.stores.length > 1 ? `${product.stores.length} stores` : product.stores[0]}
                      </div>
                    </td>
                    <td className="py-4">
                      <Badge className={`${getStatusColor(product.status)} text-xs`}>{product.status}</Badge>
                    </td>
                    <td className="py-4">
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
        </CardContent>
      </Card>
    </div>
  )
}
