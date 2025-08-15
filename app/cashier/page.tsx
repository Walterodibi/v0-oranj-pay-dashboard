"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Search, Menu, CreditCard, X, Smartphone, Building, Banknote, MapPin, Pause } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter, useSearchParams } from "next/navigation"
import { DynamicTimeDisplay } from "@/components/cashier/dynamic-time-display"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/use-toast"

// Mock product data
const products = [
  {
    id: 1,
    name: "Coca-Cola",
    price: 250,
    category: "Drinks",
    image: "/products/coca-cola.png",
    stock: 122,
    type: "Product",
    saleType: "Retail",
  },
  {
    id: 2,
    name: "Chivita Juice",
    price: 500,
    category: "Drinks",
    image: "/products/juice-chivita.png",
    stock: 85,
    type: "Product",
    saleType: "Retail",
  },
  {
    id: 3,
    name: "Beef Sausage",
    price: 1200,
    category: "Food",
    image: "/products/beef-sausage.png",
    stock: 37,
    type: "Product",
    saleType: "Wholesale",
  },
  {
    id: 4,
    name: "Whisky",
    price: 5000,
    category: "Alcohol",
    image: "/products/whisky.png",
    stock: 15,
    type: "Product",
    saleType: "Retail",
  },
  {
    id: 5,
    name: "Dettol Soap",
    price: 350,
    category: "Toiletries",
    image: "/products/dettol.png",
    stock: 200,
    type: "Product",
    saleType: "Wholesale",
  },
  {
    id: 6,
    name: "Nivea Lotion",
    price: 1800,
    category: "Cosmetics",
    image: "/products/nivea.png",
    stock: 42,
    type: "Product",
    saleType: "Retail",
  },
  {
    id: 7,
    name: "Joy Soap",
    price: 250,
    category: "Toiletries",
    image: "/products/joy-soap.png",
    stock: 150,
    type: "Product",
    saleType: "Retail",
  },
  {
    id: 8,
    name: "Delivery Service",
    price: 1000,
    category: "Services",
    image: "/diverse-delivery-network.png",
    stock: 999,
    type: "Service",
    saleType: "Retail",
  },
  {
    id: 9,
    name: "Gift Wrapping",
    price: 500,
    category: "Services",
    image: "/festive-gift-wrapping.png",
    stock: 999,
    type: "Service",
    saleType: "Retail",
  },
]

// Extract unique categories
const categories = ["All", ...new Set(products.map((product) => product.category))]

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
interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  sku?: string
}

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
  {
    name: "First Bank",
    code: "011",
    logo: "https://zyntraqtech.com/wp-content/uploads/2025/03/First_Bank_of_Nigeria_logo.png",
    ussd: "*894#",
  },
  { name: "GTBank", code: "058", logo: "https://zyntraqtech.com/wp-content/uploads/2025/05/images.png", ussd: "*737#" },
  {
    name: "Access Bank",
    code: "044",
    logo: "https://zyntraqtech.com/wp-content/uploads/2025/03/Access-Bank-New-Identity-1024x247-1.png",
    ussd: "*901#",
  },
  {
    name: "Zenith Bank",
    code: "057",
    logo: "https://zyntraqtech.com/wp-content/uploads/2025/03/zenith-bank-logo_1.png",
    ussd: "*966#",
  },
  {
    name: "Stanbic IBTC",
    code: "057",
    logo: "https://zyntraqtech.com/wp-content/uploads/2025/03/Stanbic-ibtc-3.png",
    ussd: "*966#",
  },
  {
    name: "UBA",
    code: "033",
    logo: "https://zyntraqtech.com/wp-content/uploads/2025/05/United_Bank_for_Africa_logo.svg.png",
    ussd: "*919#",
  },
  {
    name: "Wema Bank",
    code: "035",
    logo: "https://zyntraqtech.com/wp-content/uploads/2025/05/Wema-Bank-Logo-scaled.png",
    ussd: "*945#",
  },
  {
    name: "Sterling Bank",
    code: "232",
    logo: "https://zyntraqtech.com/wp-content/uploads/2025/05/SterlingLogo-scaled.png",
    ussd: "*822#",
  },
  {
    name: "Fidelity Bank",
    code: "070",
    logo: "https://zyntraqtech.com/wp-content/uploads/2025/03/fidelity-bank-nigeria-icon-1745x2048-ildkqybv.png",
    ussd: "*770#",
  },
]

export default function CashierPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, logout } = useAuth()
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
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false)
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
  const [copied, setCopied] = useState(false)
  const [currentView, setCurrentView] = useState<"products" | "cart">("products")
  const [cartSummaryExpanded, setCartSummaryExpanded] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)
  const [isCustomerSelectorOpen, setIsCustomerSelectorOpen] = useState(false)
  const [isDeliveryAssignmentOpen, setIsDeliveryAssignmentOpen] = useState(false)
  const [assignedDriver, setAssignedDriver] = useState<any>(null)
  const [availablePromotions, setAvailablePromotions] = useState([
    { id: 1, code: "NEWYEAR2024", name: "New Year Sale", discount: 20, type: "percentage" },
    { id: 2, code: "FREEDEL", name: "Free Delivery", discount: 1000, type: "fixed" },
  ])

  // Refs and state for scroll functionality
  const cartContainerRef = useRef<HTMLDivElement>(null)
  const cartSummaryRef = useRef<HTMLDivElement>(null)

  const paymentMethods: PaymentMethod[] = [
    {
      id: "qr",
      name: "QR Code",
      icon: <Smartphone className="h-5 w-5" />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: "card",
      name: "Card Payment",
      icon: <CreditCard className="h-5 w-5" />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: "bank",
      name: "Bank Transfer",
      icon: <Building className="h-5 w-5" />,
      color: "bg-green-100 text-green-600",
    },
    {
      id: "cash",
      name: "Cash",
      icon: <Banknote className="h-5 w-5" />,
      color: "bg-amber-100 text-amber-600",
    },
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  // Generate virtual account when bank transfer modal opens
  useEffect(() => {
    if (isBankTransferOpen) {
      setLoadingVirtualAccount(true)
      setVirtualAccount("")
      setSelectedBank(banks[0].code)
      setVerifyingPayment(false)
      setPaymentVerified(false)
      setCopied(false)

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

        // Show receipt after payment is verified
        const completeTimer = setTimeout(() => {
          handlePaymentComplete()
        }, 1500)

        return () => clearTimeout(completeTimer)
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [verifyingPayment])

  if (!mounted) {
    return null
  }

  // Filter products based on category, search query, product type, and sale type
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesProductType = selectedProductType === "all" || product.type === selectedProductType
    const matchesSaleType = selectedSaleType === "all" || product.saleType === selectedSaleType
    return matchesCategory && matchesSearch && matchesProductType && matchesSaleType
  })

  // Calculate cart totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const vat = subtotal * 0.08 // 8% VAT
  const serviceCharge = 0 // 0% Service Charge
  const total = subtotal + vat + deliveryFee - discount - loyaltyPoints
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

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

  // Apply promotion code
  const applyPromotionCode = (code: string) => {
    const promotion = availablePromotions.find((p) => p.code.toLowerCase() === code.toLowerCase())
    if (promotion) {
      if (promotion.type === "percentage") {
        const percentageDiscount = (promotion.discount / 100) * subtotal
        setDiscount(percentageDiscount)
      } else {
        setDiscount(promotion.discount)
      }
      toast({
        title: "Promotion Applied",
        description: `${promotion.name} has been applied to your order.`,
      })
    } else {
      toast({
        title: "Invalid Code",
        description: "The promotion code you entered is not valid.",
        variant: "destructive",
      })
    }
  }

  // Apply delivery fee
  const applyDeliveryFee = () => {
    if (deliveryValue) {
      setDeliveryFee(Number(deliveryValue))
      setIsDeliveryDialogOpen(false)
      // Open driver assignment if delivery fee is applied
      if (Number(deliveryValue) > 0) {
        setIsDeliveryAssignmentOpen(true)
      }
    } else {
      setIsDeliveryDialogOpen(false)
    }
  }

  // Handle driver assignment
  const handleDriverAssignment = (driver: any, deliveryDetails: any) => {
    setAssignedDriver(driver)
    setDeliveryFee(deliveryDetails.deliveryFee)
    toast({
      title: "Driver Assigned",
      description: `${driver.name} has been assigned for delivery.`,
    })
  }

  // Apply loyalty points
  const applyLoyaltyPoints = () => {
    if (loyaltyType === "loyalty") {
      if (selectedCustomer && selectedCustomer.loyaltyPoints >= Number(loyaltyValue)) {
        setLoyaltyPoints(Number(loyaltyValue))
        toast({
          title: "Loyalty Points Applied",
          description: `${loyaltyValue} points have been applied to your order.`,
        })
      } else {
        toast({
          title: "Insufficient Points",
          description: "Customer doesn't have enough loyalty points.",
          variant: "destructive",
        })
      }
    } else {
      // Gift card logic
      setLoyaltyPoints(Number(loyaltyValue))
    }
    setIsLoyaltyDialogOpen(false)
  }

  // Calculate cart total
  const cartTotal = subtotal + vat + deliveryFee - discount - loyaltyPoints

  // Copy account number to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 3000)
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

  // Format date for held orders
  const formatDate = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  // Check if product is in cart
  const isProductInCart = (productId: number) => {
    return cart.some((item) => item.id === productId)
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Header */}
      <header className="lg:hidden bg-[#635bff] text-white p-3 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="mobileContourPattern" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,70 Q25,20 50,70 T100,70" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,30 Q25,80 50,30 T100,30" fill="none" stroke="currentColor" strokeWidth="2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mobileContourPattern)" />
          </svg>
        </div>

        <div className="flex justify-between items-center relative z-10 mb-3">
          <div className="flex items-center space-x-2 flex-1 min-w-0">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-[#635bff]/80 p-1.5 h-8 w-8"
              onClick={() => setIsMainMenuOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </Button>
            <div className="px-2 py-1 rounded-full bg-[#042f2e] text-[#2bcdb8] text-xs flex items-center min-w-0 max-w-[140px]">
              <MapPin className="h-3 w-3 mr-1 flex-shrink-0" />
              <span className="truncate">{shopName}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <DynamicTimeDisplay className="text-xs" />
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-[#635bff]/80 relative p-1.5 h-8 w-8"
              onClick={() => setIsHeldOrdersOpen(true)}
            >
              <Pause className="h-4 w-4" />
              {heldOrders.length > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-red-500 text-white flex items-center justify-center animate-pulse">
                  {heldOrders.length}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="relative z-10">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <Input
            ref={searchInputRef}
            placeholder="Search products..."
            className="pl-9 pr-9 bg-white border-white text-black placeholder:text-gray-500 text-sm h-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              onClick={clearSearch}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </header>

      {/* Desktop Header */}
      <header className="hidden lg:block bg-[#635bff] text-[#2bcdb8] p-3 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="desktopContourPattern" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,70 Q25,20 50,70 T100,70" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M0,30 Q25,80 50,30 T100,30" fill="none" stroke="currentColor" strokeWidth="2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#desktopContourPattern)" />
          </svg>
        </div>

        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center min-w-0 flex-1">
            <div className="mr-4 px-3 py-1 rounded-full bg-[#042f2e] text-[#2bcdb8] text-sm flex items-center flex-shrink-0">
              <MapPin className="h-3.5 w-3.5 mr-1.5" />
              <span className="truncate max-w-[200px]">{shopName}</span>
            </div>
            <div className="relative flex-1 max-w-[600px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                ref={searchInputRef}
                placeholder="Search products..."
                className="pl-10 pr-10 bg-white border-white text-black placeholder:text-gray-500 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={clearSearch}
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <DynamicTimeDisplay className="text-sm" />
            <Button
              variant="ghost"
              size="sm"
              className="text-[#2bcdb8] hover:bg-[#635bff]/80 relative p-1.5 h-9 w-9"
              onClick={() => setIsHeldOrdersOpen(true)}
            >
              <Pause className="h-5 w-5" />
              {heldOrders.length > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-red-500 text-white flex items-center justify-center animate-pulse">
                  {heldOrders.length}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </header>
    </div>
  )
}
