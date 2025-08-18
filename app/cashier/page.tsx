"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/contexts/auth-context"
import { DynamicTimeDisplay } from "@/components/cashier/dynamic-time-display"
import { CustomerSelector } from "@/components/cashier/customer-selector"
import { DeliveryAssignment } from "@/components/cashier/delivery-assignment"
import { PaymentModal } from "@/components/cashier/payment-modal"
import { ReceiptModal } from "@/components/cashier/receipt-modal"
import { ShoppingCart, Plus, Minus, Trash2, Search, LogOut, Package, DollarSign } from "lucide-react"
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

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  loyaltyPoints: number
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Chivita Juice",
    price: 450,
    image: "/products/juice-chivita.png",
    category: "Beverages",
    stock: 50,
  },
  { id: "2", name: "Coca Cola", price: 200, image: "/products/coca-cola.png", category: "Beverages", stock: 100 },
  { id: "3", name: "Beef Sausage", price: 1200, image: "/products/beef-sausage.png", category: "Meat", stock: 25 },
  { id: "4", name: "Whisky", price: 8500, image: "/products/whisky.png", category: "Alcohol", stock: 15 },
  { id: "5", name: "Dettol", price: 850, image: "/products/dettol.png", category: "Health", stock: 30 },
  { id: "6", name: "Nivea Cream", price: 1100, image: "/products/nivea.png", category: "Beauty", stock: 40 },
  { id: "7", name: "Joy Soap", price: 320, image: "/products/joy-soap.png", category: "Personal Care", stock: 60 },
]

export default function CashierPage() {
  const { user, logout } = useAuth()
  const [products] = useState<Product[]>(mockProducts)
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [selectedDriver, setSelectedDriver] = useState<string>("")
  const [paymentModalOpen, setPaymentModalOpen] = useState(false)
  const [receiptModalOpen, setReceiptModalOpen] = useState(false)
  const [lastTransaction, setLastTransaction] = useState<any>(null)

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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

    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const product = products.find((p) => p.id === id)
          return { ...item, quantity: Math.min(quantity, product?.stock || 0) }
        }
        return item
      }),
    )
  }

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
    setSelectedCustomer(null)
    setSelectedDriver("")
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.075 // 7.5% VAT
  const total = subtotal + tax

  const handleCheckout = () => {
    if (cart.length === 0) return
    setPaymentModalOpen(true)
  }

  const handlePaymentComplete = (paymentMethod: string, amountPaid: number) => {
    const transaction = {
      id: `TXN-${Date.now()}`,
      items: cart,
      customer: selectedCustomer,
      driver: selectedDriver,
      subtotal,
      tax,
      total,
      paymentMethod,
      amountPaid,
      change: amountPaid - total,
      timestamp: new Date(),
      cashier: user?.name,
    }

    setLastTransaction(transaction)
    setPaymentModalOpen(false)
    setReceiptModalOpen(true)
    clearCart()
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Panel - Products */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Image src="/images/OranjPay-Black.png" alt="OranjPay" width={120} height={40} className="h-8 w-auto" />
              <Separator orientation="vertical" className="h-8" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">POS Terminal</h1>
                <p className="text-sm text-gray-500">Cashier: {user?.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <DynamicTimeDisplay />
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="p-6 bg-white border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="aspect-square relative mb-3">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  <h3 className="font-medium text-sm mb-1 line-clamp-2">{product.name}</h3>
                  <p className="text-lg font-bold text-orange-600 mb-2">₦{product.price.toLocaleString()}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant={product.stock > 10 ? "default" : "destructive"} className="text-xs">
                      {product.stock} left
                    </Badge>
                    <Button
                      size="sm"
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                      className="bg-orange-600 hover:bg-orange-700"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Cart */}
      <div className="w-96 bg-white border-l flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Cart ({cart.length})
            </h2>
            {cart.length > 0 && (
              <Button variant="outline" size="sm" onClick={clearCart}>
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Customer Selection */}
          <CustomerSelector selectedCustomer={selectedCustomer} onCustomerSelect={setSelectedCustomer} />

          {/* Delivery Assignment */}
          <DeliveryAssignment selectedDriver={selectedDriver} onDriverSelect={setSelectedDriver} />
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Your cart is empty</p>
              <p className="text-sm">Add products to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 relative">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{item.name}</h4>
                    <p className="text-orange-600 font-semibold">₦{item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="p-6 border-t bg-gray-50">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax (7.5%):</span>
                <span>₦{tax.toLocaleString()}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total:</span>
                <span className="text-orange-600">₦{total.toLocaleString()}</span>
              </div>
            </div>
            <Button onClick={handleCheckout} className="w-full bg-orange-600 hover:bg-orange-700" size="lg">
              <DollarSign className="h-4 w-4 mr-2" />
              Checkout
            </Button>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      <PaymentModal
        open={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        total={total}
        onPaymentComplete={handlePaymentComplete}
      />

      {/* Receipt Modal */}
      <ReceiptModal open={receiptModalOpen} onClose={() => setReceiptModalOpen(false)} transaction={lastTransaction} />
    </div>
  )
}
