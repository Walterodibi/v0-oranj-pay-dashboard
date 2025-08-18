"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CustomerSelector } from "@/components/cashier/customer-selector"
import { DeliveryAssignment } from "@/components/cashier/delivery-assignment"
import { PaymentModal } from "@/components/cashier/payment-modal"
import { ReceiptModal } from "@/components/cashier/receipt-modal"
import { Search, Plus, Minus, Trash2, ShoppingCart, CreditCard, Package, Scan } from "lucide-react"
import Image from "next/image"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
  sku: string
}

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  loyaltyPoints: number
}

const products = [
  {
    id: "1",
    name: "Coca-Cola 35cl",
    price: 200,
    stock: 50,
    image: "/products/coca-cola.png",
    sku: "CC-001",
    category: "Beverages",
  },
  {
    id: "2",
    name: "Chivita Juice 1L",
    price: 500,
    stock: 30,
    image: "/products/juice-chivita.png",
    sku: "CJ-002",
    category: "Beverages",
  },
  {
    id: "3",
    name: "Beef Sausage",
    price: 1200,
    stock: 20,
    image: "/products/beef-sausage.png",
    sku: "BS-003",
    category: "Meat",
  },
  {
    id: "4",
    name: "Whisky 750ml",
    price: 5000,
    stock: 15,
    image: "/products/whisky.png",
    sku: "WH-004",
    category: "Alcohol",
  },
  {
    id: "5",
    name: "Dettol Soap",
    price: 350,
    stock: 40,
    image: "/products/dettol.png",
    sku: "DS-005",
    category: "Personal Care",
  },
  {
    id: "6",
    name: "Nivea Cream",
    price: 800,
    stock: 25,
    image: "/products/nivea.png",
    sku: "NV-006",
    category: "Personal Care",
  },
]

export default function CashierPOS() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showReceiptModal, setShowReceiptModal] = useState(false)
  const [showDeliveryModal, setShowDeliveryModal] = useState(false)
  const [lastTransaction, setLastTransaction] = useState<any>(null)

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const addToCart = (product: any) => {
    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([
        ...cart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          sku: product.sku,
        },
      ])
    }
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
    } else {
      setCart(cart.map((item) => (item.id === id ? { ...item, quantity } : item)))
    }
  }

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
    setSelectedCustomer(null)
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const handlePayment = (paymentData: any) => {
    const transaction = {
      id: `TXN-${Date.now()}`,
      items: cart,
      customer: selectedCustomer,
      total: getCartTotal(),
      payment: paymentData,
      timestamp: new Date(),
    }

    setLastTransaction(transaction)
    setShowPaymentModal(false)
    setShowReceiptModal(true)

    // Clear cart after successful payment
    setTimeout(() => {
      clearCart()
    }, 1000)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-120px)]">
      {/* Products Section */}
      <div className="lg:col-span-2 space-y-4">
        {/* Search Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search products by name or SKU..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline">
                <Scan className="mr-2 h-4 w-4" />
                Scan
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto max-h-[calc(100vh-250px)]">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-3">
                <div className="aspect-square mb-2 relative">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-medium text-sm truncate">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.sku}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-green-600">₦{product.price.toLocaleString()}</span>
                    <Badge variant="outline" className="text-xs">
                      {product.stock} left
                    </Badge>
                  </div>
                  <Button
                    size="sm"
                    className="w-full bg-orange-500 hover:bg-orange-600"
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                  >
                    <Plus className="mr-1 h-3 w-3" />
                    Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart Section */}
      <div className="space-y-4">
        {/* Customer Selection */}
        <CustomerSelector selectedCustomer={selectedCustomer} onCustomerSelect={setSelectedCustomer} />

        {/* Cart */}
        <Card className="flex-1">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Cart ({getCartItemCount()})
              </div>
              {cart.length > 0 && (
                <Button variant="outline" size="sm" onClick={clearCart}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {cart.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Cart is empty</p>
                <p className="text-sm">Add products to get started</p>
              </div>
            ) : (
              <>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={40}
                        height={40}
                        className="rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">₦{item.price.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-6 w-6 p-0 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-6 w-6 p-0 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0 text-red-500"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Cart Total */}
                <div className="border-t pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>₦{getCartTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax (7.5%):</span>
                    <span>₦{Math.round(getCartTotal() * 0.075).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total:</span>
                    <span>₦{Math.round(getCartTotal() * 1.075).toLocaleString()}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => setShowPaymentModal(true)}>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Process Payment
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => setShowDeliveryModal(true)}
                  >
                    Assign Delivery
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <PaymentModal
        open={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        total={Math.round(getCartTotal() * 1.075)}
        onPaymentComplete={handlePayment}
      />

      <ReceiptModal open={showReceiptModal} onClose={() => setShowReceiptModal(false)} transaction={lastTransaction} />

      <DeliveryAssignment
        open={showDeliveryModal}
        onClose={() => setShowDeliveryModal(false)}
        order={{
          items: cart,
          customer: selectedCustomer,
          total: getCartTotal(),
        }}
      />
    </div>
  )
}
