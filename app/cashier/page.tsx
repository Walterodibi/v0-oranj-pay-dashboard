"use client"

import type React from "react"

import { useState, useEffect, useRef, useCallback } from "react"
import {
  Minus,
  Plus,
  Search,
  ShoppingCart,
  CreditCard,
  X,
  ChevronDown,
  Smartphone,
  Building,
  Banknote,
  ChevronUp,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { DynamicTimeDisplay } from "@/components/cashier/dynamic-time-display"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PaymentModal } from "@/components/cashier/payment-modal"
import { ConnectivityStatus } from "@/components/connectivity-status"

// Mock product data
const productCategories = [
  {
    name: "Beverages",
    products: [
      { id: 1, name: "Coca-Cola", price: 150, image: "/products/coca-cola.png" },
      { id: 2, name: "Chivita Juice", price: 350, image: "/products/juice-chivita.png" },
      { id: 3, name: "Whisky", price: 5000, image: "/products/whisky.png" },
    ],
  },
  {
    name: "Food",
    products: [{ id: 4, name: "Beef Sausage", price: 1200, image: "/products/beef-sausage.png" }],
  },
  {
    name: "Toiletries",
    products: [
      { id: 5, name: "Dettol Soap", price: 250, image: "/products/dettol.png" },
      { id: 6, name: "Nivea Lotion", price: 1800, image: "/products/nivea.png" },
      { id: 7, name: "Joy Soap", price: 200, image: "/products/joy-soap.png" },
    ],
  },
]

// Additional product categories for demonstration
const additionalCategories = [
  "Electronics",
  "Stationery",
  "Household",
  "Bakery",
  "Dairy",
  "Snacks",
  "Frozen Foods",
  "Canned Goods",
  "Fruits",
  "Vegetables",
]

interface Product {
  id: number
  name: string
  price: number
  image: string
  quantity?: number
}

interface CartItem extends Product {
  quantity: number
}

// Extract unique categories
const categories = ["All", ...new Set(productCategories.map((category) => category.name))]

// Product types
const productTypes = [
  { label: "All", value: "all" },
  { label: "Products", value: "Product" },
  { label: "Services", value: "Service" },
]

// Sale types
const saleTypes = [
  { label: "All", value: "all" },
  { label: "Retail", value: "Retail" },
  { label: "Wholesale", value: "Wholesale" },
]

// Cart item type
// interface CartItem {
//   id: number
//   name: string
//   price: number
//   quantity: number
//   image: string
//   sku?: string
// }

interface HeldOrder {
  id: string
  items: CartItem[]
  total: number
  timestamp: Date
}

interface Order {
  id: string
  items: CartItem[]
  total: number
  timestamp: Date
}

interface PaymentMethod {
  id: string
  name: string
  icon: React.ReactNode
  color: string
}

interface Bank {
  name: string
  code: string
  logo: string
  ussd?: string
}

const banks: Bank[] = [
  { name: "First Bank", code: "011", logo: "/abstract-geometric-logo.png", ussd: "*894#" },
  { name: "GTBank", code: "058", logo: "/gtbank-logo-abstract.png", ussd: "*737#" },
  { name: "Access Bank", code: "044", logo: "/abstract-geometric-logo.png", ussd: "*901#" },
  { name: "Zenith Bank", code: "057", logo: "/abstract-geometric-logo.png", ussd: "*966#" },
  { name: "UBA", code: "033", logo: "/abstract-geometric-logo.png", ussd: "*919#" },
  { name: "Wema Bank", code: "035", logo: "/wema-bank-logo-abstract.png", ussd: "*945#" },
  {
    name: "Sterling Bank",
    code: "232",
    logo: "/sterling-bank-abstract.png",
    ussd: "*822#",
  },
  {
    name: "Fidelity Bank",
    code: "070",
    logo: "/stylized-financial-institution-logo.png",
    ussd: "*770#",
  },
]

export default function CashierPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, logout } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [mounted, setMounted] = useState(false)
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [isQrModalOpen, setIsQrModalOpen] = useState(false)
  const [isBankTransferOpen, setIsBankTransferOpen] = useState(false)
  const [isHeldOrdersOpen, setIsHeldOrdersOpen] = useState(false)
  const [isMainMenuOpen, setIsMainMenuOpen] = useState(false)
  const [heldOrders, setHeldOrders] = useState<Order[]>([])
  const [selectedOrder, setSelectedOrder] = useState<HeldOrder | null>(null)
  const [virtualAccount, setVirtualAccount] = useState<string>("")
  const [loadingVirtualAccount, setLoadingVirtualAccount] = useState(false)
  const [selectedBank, setSelectedBank] = useState<string>("")
  const [verifyingPayment, setVerifyingPayment] = useState(false)
  const [paymentVerified, setPaymentVerified] = useState(false)
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false)
  const [shopName, setShopName] = useState("OranjPay Demo Store")
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null)
  const [editingQuantity, setEditingQuantity] = useState<number | null>(null)
  const [quantityValue, setQuantityValue] = useState<string>("")
  const [discount, setDiscount] = useState(0)
  const [deliveryFee, setDeliveryFee] = useState(0)
  const [loyaltyPoints, setLoyaltyPoints] = useState(0)
  const [isDiscountDialogOpen, setIsDiscountDialogOpen] = useState(false)
  const [isDeliveryDialogOpen, setIsDeliveryDialogOpen] = useState(false)
  const [isLoyaltyDialogOpen, setIsLoyaltyDialogOpen] = useState(false)
  const [discountValue, setDiscountValue] = useState("")
  const [deliveryValue, setDeliveryValue] = useState("")
  const [loyaltyValue, setLoyaltyValue] = useState("")
  const [selectedQrBank, setSelectedQrBank] = useState<string>(banks[0].code)
  const [selectedProductType, setSelectedProductType] = useState("all")
  const [selectedSaleType, setSelectedSaleType] = useState("all")
  const [isPrinting, setPrinting] = useState(false)
  const receiptRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [isConfirmCancelOpen, setIsConfirmCancelOpen] = useState(false)
  const [orderToCancel, setOrderToCancel] = useState<string | null>(null)
  const [discountType, setDiscountType] = useState<"amount" | "percentage">("amount")
  const [loyaltyType, setLoyaltyType] = useState<"giftCard" | "loyalty">("loyalty")
  const [giftCardCode, setGiftCardCode] = useState("")
  const [customerSearch, setCustomerSearch] = useState("")

  // Refs for scroll functionality
  const orderContentRef = useRef<HTMLDivElement>(null)
  const [isAtBottom, setIsAtBottom] = useState(false)
  const [showScrollButton, setShowScrollButton] = useState(false)

  const paymentMethods: PaymentMethod[] = [
    {
      id: "qr",
      name: "QR Code",
      icon: <Smartphone className="h-6 w-6" />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: "card",
      name: "Card Payment",
      icon: <CreditCard className="h-6 w-6" />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: "bank",
      name: "Bank Transfer",
      icon: <Building className="h-6 w-6" />,
      color: "bg-green-100 text-green-600",
    },
    {
      id: "cash",
      name: "Cash",
      icon: <Banknote className="h-6 w-6" />,
      color: "bg-amber-100 text-amber-600",
    },
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      if (!orderContentRef.current) return

      const { scrollTop, scrollHeight, clientHeight } = orderContentRef.current
      const isBottom = scrollTop + clientHeight >= scrollHeight - 10

      setIsAtBottom(isBottom)
      setShowScrollButton(scrollTop > 20 || cart.length > 3)
    }

    const orderContent = orderContentRef.current
    if (orderContent) {
      orderContent.addEventListener("scroll", handleScroll)
      // Initial check
      handleScroll()

      return () => {
        orderContent.removeEventListener("scroll", handleScroll)
      }
    }
  }, [cart.length])

  // Also update the cart changes effect to trigger scroll check
  useEffect(() => {
    if (orderContentRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = orderContentRef.current
      const isBottom = scrollTop + clientHeight >= scrollHeight - 10

      setIsAtBottom(isBottom)
      setShowScrollButton(cart.length > 3)
    }
  }, [cart])

  // Scroll function
  const scrollToPosition = useCallback(() => {
    if (!orderContentRef.current) return

    if (isAtBottom) {
      // Scroll to top
      orderContentRef.current.scrollTo({
        top: 0,
        behavior: "auto",
      })
    } else {
      // Scroll to bottom
      orderContentRef.current.scrollTo({
        top: orderContentRef.current.scrollHeight,
        behavior: "auto",
      })
    }
  }, [isAtBottom])

  // Generate virtual account when bank transfer modal opens
  useEffect(() => {
    if (isBankTransferOpen) {
      setLoadingVirtualAccount(true)
      setVirtualAccount("")
      setSelectedBank(banks[0].code)
      setVerifyingPayment(false)
      setPaymentVerified(false)

      // Simulate loading virtual account
      const timer = setTimeout(() => {
        setVirtualAccount(
          "9" +
            Math.floor(Math.random() * 1000000000)
              .toString()
              .padStart(9, "0"),
        )
        setLoadingVirtualAccount(false)
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [isBankTransferOpen])

  // Simulate payment verification
  useEffect(() => {
    if (verifyingPayment) {
      const timer = setTimeout(() => {
        setPaymentVerified(true)
        setVerifyingPayment(false)
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [verifyingPayment])

  if (!mounted) {
    return null
  }

  // Filter products based on category, search query, product type, and sale type
  // const filteredProducts = products.filter((product) => {
  //   const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
  //   const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
  //   const matchesProductType = selectedProductType === "all" || product.type === selectedProductType
  //   const matchesSaleType = selectedSaleType === "all" || product.saleType === selectedSaleType
  //   return matchesCategory && matchesSearch && matchesProductType && matchesSaleType
  // })

  const filteredProducts = productCategories.flatMap((category) =>
    category.products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const addToCartNew = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      if (existingItem) {
        return prevCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCartNew = (productId: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId)
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) => (item.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
      } else {
        return prevCart.filter((item) => item.id !== productId)
      }
    })
  }

  const removeItemCompletely = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Calculate cart totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const vat = subtotal * 0.08 // 8% VAT
  const serviceCharge = 0 // 0% Service Charge
  const total = subtotal + vat + deliveryFee - discount - loyaltyPoints

  // Add item to cart
  const addToCart = (product: any) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)

      if (existingItem) {
        return prevCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  // Remove product from cart
  const removeFromCart = (productId: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId)
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) => (item.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
      } else {
        return prevCart.filter((item) => item.id !== productId)
      }
    })
  }

  // Delete product from cart
  const deleteFromCart = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  // Update item quantity
  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(id)
      return
    }

    setCart((prevCart) => prevCart.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  // Clear cart
  const clearCart = () => {
    setCart([])
    setDiscount(0)
    setDeliveryFee(0)
    setLoyaltyPoints(0)
  }

  // Hold order
  const holdOrder = () => {
    if (cart.length === 0) return

    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 10000)}`,
      items: [...cart],
      total: cartTotal,
      timestamp: new Date(),
    }

    setHeldOrders((prev) => [...prev, newOrder])
    clearCart()
  }

  // Restore a held order
  const restoreOrder = (order: Order) => {
    setCart(order.items)
    setHeldOrders((prev) => prev.filter((o) => o.id !== order.id))
    setIsHeldOrdersOpen(false)
  }

  const cancelOrder = (orderId: string) => {
    setOrderToCancel(orderId)
    setIsConfirmCancelOpen(true)
  }

  const confirmCancelOrder = () => {
    if (orderToCancel) {
      setHeldOrders((prev) => prev.filter((o) => o.id !== orderToCancel))
      setOrderToCancel(null)
    }
    setIsConfirmCancelOpen(false)
  }

  // Handle logout
  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  // Handle navigation
  const handleNavigation = (path: string) => {
    router.push(path)
  }

  // Handle payment method selection
  const handlePaymentMethodSelect = (methodId: string) => {
    setSelectedPaymentMethod(methodId)
    setIsPaymentModalOpen(false)

    // Open the appropriate modal directly
    if (methodId === "qr") {
      setIsQrModalOpen(true)
    } else if (methodId === "bank") {
      setIsBankTransferOpen(true)
    } else if (methodId === "cash" || methodId === "card") {
      // For cash and card payment methods, just complete the payment
      handlePaymentComplete()
    }
  }

  // Handle payment completion
  const handlePaymentComplete = () => {
    setIsQrModalOpen(false)
    setIsBankTransferOpen(false)
    setIsReceiptModalOpen(true)
  }

  // Handle receipt close
  const handleReceiptClose = () => {
    setIsReceiptModalOpen(false)
    clearCart()
  }

  // Handle quantity input change
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === "" || /^\d+$/.test(value)) {
      setQuantityValue(value)
    }
  }

  // Handle quantity input blur
  const handleQuantityBlur = (id: number) => {
    if (quantityValue !== "") {
      const newQuantity = Number.parseInt(quantityValue)
      if (newQuantity > 0) {
        updateQuantity(id, newQuantity)
      }
    }
    setEditingQuantity(null)
    setQuantityValue("")
  }

  // Start editing quantity
  const startEditingQuantity = (id: number, currentQty: number) => {
    setEditingQuantity(id)
    setQuantityValue(currentQty.toString())
  }

  // Apply discount
  const applyDiscount = () => {
    if (discountValue) {
      if (discountType === "amount") {
        setDiscount(Number(discountValue))
      } else {
        // Calculate percentage discount
        const percentageDiscount = (Number(discountValue) / 100) * subtotal
        setDiscount(percentageDiscount)
      }
    }
    setIsDiscountDialogOpen(false)
  }

  // Apply delivery fee
  const applyDeliveryFee = () => {
    if (deliveryValue) {
      setDeliveryFee(Number(deliveryValue))
    }
    setIsDeliveryDialogOpen(false)
  }

  // Apply loyalty points
  const applyLoyaltyPoints = () => {
    if (loyaltyValue) {
      setLoyaltyPoints(Number(loyaltyValue))
    }
    setIsLoyaltyDialogOpen(false)
  }

  // Calculate cart total
  const cartTotal = subtotal + vat + deliveryFee - discount - loyaltyPoints

  // Copy account number to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  // Clear search
  const clearSearch = () => {
    setSearchQuery("")
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }

  // Handle print receipt
  const handlePrint = () => {
    setPrinting(true)

    // Create a printable version of the receipt
    const receiptContent = receiptRef.current?.innerHTML || ""
    const printWindow = window.open("", "_blank")

    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Receipt</title>
            <style>
              body {
                font-family: 'Courier New', monospace;
                width: 300px;
                margin: 0 auto;
                padding: 10px;
              }
              .receipt-header {
                text-align: center;
                margin-bottom: 10px;
              }
              .receipt-item {
                display: flex;
                justify-content: space-between;
                margin: 5px 0;
              }
              .receipt-total {
                font-weight: bold;
                margin-top: 10px;
                border-top: 1px dashed #000;
                padding-top: 10px;
              }
              .receipt-footer {
                text-align: center;
                margin-top: 20px;
                font-size: 12px;
              }
              .dotted-line {
                border-top: 1px dashed #000;
                margin: 10px 0;
              }
            </style>
          </head>
          <body>
            ${receiptContent}
          </body>
        </html>
      `)

      printWindow.document.close()
      printWindow.focus()
      printWindow.print()
      printWindow.close()
    }

    setTimeout(() => {
      setPrinting(false)
    }, 2000)
  }

  // Generate receipt number
  const receiptNumber = `R-${Math.floor(100000 + Math.random() * 900000)}`
  const currentDate = new Date().toLocaleDateString()
  const currentTime = new Date().toLocaleTimeString()

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white p-4 shadow-sm flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold">OranjPay Cashier</h1>
          <ConnectivityStatus />
        </div>
        <DynamicTimeDisplay />
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Side - Products */}
        <div className="w-2/3 p-4 overflow-hidden flex flex-col">
          {/* Search and Categories */}
          <div className="mb-4 flex space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                placeholder="Search products..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Categories Tabs */}
          <Tabs defaultValue="All" className="flex-1 flex flex-col overflow-hidden">
            <div className="overflow-x-auto pb-2">
              <TabsList className="mb-2 flex space-x-1 bg-transparent h-auto p-0">
                <TabsTrigger
                  value="All"
                  className="px-3 py-1.5 rounded-md data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                  onClick={() => setActiveCategory("All")}
                >
                  All
                </TabsTrigger>
                {productCategories.map((category) => (
                  <TabsTrigger
                    key={category.name}
                    value={category.name}
                    className="px-3 py-1.5 rounded-md data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                    onClick={() => setActiveCategory(category.name)}
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
                {additionalCategories.map((category) => (
                  <TabsTrigger
                    key={category}
                    value={category}
                    className="px-3 py-1.5 rounded-md data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* All Products Tab */}
            <TabsContent value="All" className="flex-1 overflow-y-auto mt-0 data-[state=active]:flex-1">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <div className="h-32 bg-gray-100 flex items-center justify-center p-2">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <CardContent className="p-3">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-sm">{product.name}</h3>
                        <span className="text-sm font-bold">₦{product.price.toLocaleString()}</span>
                      </div>
                      <Button
                        onClick={() => addToCartNew(product)}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                        size="sm"
                      >
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Category Tabs */}
            {productCategories.map((category) => (
              <TabsContent key={category.name} value={category.name} className="flex-1 overflow-y-auto mt-0">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {category.products.map((product) => (
                    <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                      <div className="h-32 bg-gray-100 flex items-center justify-center p-2">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <CardContent className="p-3">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium text-sm">{product.name}</h3>
                          <span className="text-sm font-bold">₦{product.price.toLocaleString()}</span>
                        </div>
                        <Button
                          onClick={() => addToCartNew(product)}
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                          size="sm"
                        >
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}

            {/* Empty tabs for additional categories */}
            {additionalCategories.map((category) => (
              <TabsContent key={category} value={category} className="flex-1 overflow-y-auto mt-0">
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <ShoppingCart size={48} className="mb-2 opacity-30" />
                  <p>No products in this category yet</p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Right Side - Current Order */}
        <div className="w-1/3 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-bold flex items-center">
              <ShoppingCart className="mr-2" size={20} />
              Current Order
            </h2>
          </div>

          {/* Order Items */}
          <div ref={orderContentRef} className="flex-1 overflow-y-auto p-4 relative">
            {/* Scroll button - moved to top */}
            {showScrollButton && cart.length > 0 && (
              <button
                onClick={scrollToPosition}
                className="float-right mb-2 bg-white border border-gray-200 rounded-md px-2 py-1 text-xs shadow-sm hover:shadow-md transition-all flex items-center space-x-1"
                aria-label={isAtBottom ? "Scroll to items" : "Scroll to summary"}
              >
                <span>{isAtBottom ? "View items" : "View total"}</span>
                {isAtBottom ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            )}
            <div className="clear-both"></div>

            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <ShoppingCart size={48} className="mb-2 opacity-30" />
                <p>Your cart is empty</p>
              </div>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center mb-4 border-b pb-3">
                    <div className="h-12 w-12 bg-gray-100 rounded flex items-center justify-center mr-3">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain p-1"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      <p className="text-sm text-gray-600">
                        ₦{item.price.toLocaleString()} x {item.quantity}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 rounded-full"
                        onClick={() => removeFromCartNew(item.id)}
                      >
                        <Minus size={14} />
                      </Button>
                      <span className="w-6 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 rounded-full"
                        onClick={() => addToCartNew(item)}
                      >
                        <Plus size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-gray-400 hover:text-red-500"
                        onClick={() => removeItemCompletely(item.id)}
                      >
                        <X size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-between mb-2">
              <span className="font-medium">Subtotal</span>
              <span>₦{totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="font-medium">Tax (7.5%)</span>
              <span>₦{(totalAmount * 0.075).toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-4 text-lg font-bold">
              <span>Total</span>
              <span>₦{(totalAmount * 1.075).toLocaleString()}</span>
            </div>
            <Button
              className="w-full bg-orange-500 hover:bg-orange-600 text-white"
              disabled={cart.length === 0}
              onClick={() => setIsPaymentModalOpen(true)}
            >
              Proceed to Payment
            </Button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        totalAmount={totalAmount * 1.075}
        items={cart}
      />
    </div>
  )
}
