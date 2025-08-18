"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DynamicTimeDisplay } from "@/components/cashier/dynamic-time-display"
import { CustomerSelector } from "@/components/cashier/customer-selector"
import { DeliveryAssignment } from "@/components/cashier/delivery-assignment"
import { PaymentModal } from "@/components/cashier/payment-modal"
import { ReceiptModal } from "@/components/cashier/receipt-modal"
import { useAuth } from "@/contexts/auth-context"
import { Search, ShoppingCart, Plus, Minus, Trash2, User, LogOut, Calculator } from "lucide-react"
import Image from "next/image"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  stock: number
}

interface CartItem extends Product {
  quantity: number
}

const products: Product[] = [
  { id: "1", name: "Coca Cola 35cl", price: 250, image: "/products/coca-cola.png", category: "Beverages", stock: 50 },
  {
    id: "2",
    name: "Chivita Juice 1L",
    price: 500,
    image: "/products/juice-chivita.png",
    category: "Beverages",
    stock: 30,
  },
  { id: "3", name: "Beef Sausage", price: 500, image: "/products/beef-sausage.png", category: "Food", stock: 25 },
  { id: "4", name: "Whisky 75cl", price: 2500, image: "/products/whisky.png", category: "Alcohol", stock: 15 },
  { id: "5", name: "Dettol Soap", price: 300, image: "/products/dettol.png", category: "Personal Care", stock: 40 },
  { id: "6", name: "Nivea Cream", price: 800, image: "/products/nivea.png", category: "Personal Care", stock: 20 },
  { id: "7", name: "Joy Dishwashing", price: 450, image: "/products/joy-soap.png", category: "Household", stock: 35 },
]

export default function CashierPage() {
  const { user, logout } = useAuth()
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)
  const [assignedDriver, setAssignedDriver] = useState<any>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showReceiptModal, setShowReceiptModal] = useState(false)
  const [completedTransaction, setCompletedTransaction] = useState<any>(null)

  const categories = ["All", "Beverages", "Food", "Alcohol", "Personal Care", "Household"]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item,
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }

    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
    setSelectedCustomer(null)
    setAssignedDriver(null)
  }

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const handlePaymentComplete = (paymentDetails: any) => {
    const transaction = {
      id: `TXN-${Date.now()}`,
      items: cart,
      customer: selectedCustomer,
      driver: assignedDriver,
      total: getTotalAmount(),
      payment: paymentDetails,
      timestamp: new Date(),
    }

    setCompletedTransaction(transaction)
    setShowPaymentModal(false)
    setShowReceiptModal(true)
    clearCart()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Image src="/images/OranjPay-Black.png" alt="OranjPay" width={120} height={36} className="h-9 w-auto" />
            <div className="h-8 w-px bg-gray-300" />
            <div>
              <h1 className="text-xl font-semibold text-gray-900">POS Terminal</h1>
              <p className="text-sm text-gray-500">Cashier Station</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <DynamicTimeDisplay />
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">{user?.name}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Products Section */}
        <div className="flex-1 p-6">
          {/* Search and Filters */}
          <div className="mb-6">
            <div className="flex gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-orange-500 hover:bg-orange-600" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => addToCart(product)}
              >
                <CardContent className="p-4">
                  <div className="aspect-square mb-3 bg-gray-100 rounded-lg overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={150}
                      height={150}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-medium text-sm mb-1 line-clamp-2">{product.name}</h3>
                  <p className="text-lg font-bold text-orange-600 mb-2">₦{product.price.toLocaleString()}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant={product.stock > 10 ? "secondary" : "destructive"} className="text-xs">
                      {product.stock} left
                    </Badge>
                    <Button size="sm" className="h-8 w-8 p-0 bg-orange-500 hover:bg-orange-600">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Cart Section */}
        <div className="w-96 bg-white border-l shadow-lg">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Cart</h2>
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-gray-500" />
                <Badge variant="secondary">{getTotalItems()}</Badge>
              </div>
            </div>

            <CustomerSelector selectedCustomer={selectedCustomer} onCustomerSelect={setSelectedCustomer} />

            {selectedCustomer && (
              <DeliveryAssignment assignedDriver={assignedDriver} onDriverAssign={setAssignedDriver} />
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center text-gray-500 mt-8">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Your cart is empty</p>
                <p className="text-sm">Add products to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={50}
                      height={50}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-orange-600 font-semibold">₦{item.price.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0 bg-transparent"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0 bg-transparent"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t bg-gray-50">
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>₦{getTotalAmount().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (7.5%):</span>
                  <span>₦{Math.round(getTotalAmount() * 0.075).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Total:</span>
                  <span className="text-orange-600">₦{Math.round(getTotalAmount() * 1.075).toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  className="w-full bg-orange-500 hover:bg-orange-600"
                  onClick={() => setShowPaymentModal(true)}
                  disabled={cart.length === 0}
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Proceed to Payment
                </Button>
                <Button variant="outline" className="w-full bg-transparent" onClick={clearCart}>
                  Clear Cart
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        total={Math.round(getTotalAmount() * 1.075)}
        onPaymentComplete={handlePaymentComplete}
      />

      <ReceiptModal
        isOpen={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
        transaction={completedTransaction}
      />
    </div>
  )
}
