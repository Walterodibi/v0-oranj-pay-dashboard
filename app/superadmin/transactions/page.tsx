"use client"

import { useState } from "react"
import { Search, Eye, Calendar, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

// Mock transaction data with admin/store relationships
const transactions = [
  {
    id: "#1008GY",
    store: "Main Store",
    adminId: 1,
    adminName: "Sarah Johnson",
    cashier: "John Doe",
    customer: "Alice Johnson",
    amount: 2500,
    paymentMethod: "Cash",
    status: "Completed",
    date: "Tuesday at 10:05 pm",
    items: [
      { name: "Coca-Cola 35cl", quantity: 2, price: 250 },
      { name: "Chivita Juice 1L", quantity: 4, price: 500 },
    ],
    channel: "POS System",
  },
  {
    id: "#1007GY",
    store: "Branch Store",
    adminId: 2,
    adminName: "Michael Chen",
    cashier: "Alice Smith",
    customer: "Bob Wilson",
    amount: 4200,
    paymentMethod: "Card",
    status: "Completed",
    date: "Aug 6 at 4:42 pm",
    items: [
      { name: "Beef Sausage Roll", quantity: 2, price: 1200 },
      { name: "Dettol Soap Bar", quantity: 5, price: 350 },
    ],
    channel: "Online Store",
  },
  {
    id: "#1006GY",
    store: "Mall Kiosk",
    adminId: 3,
    adminName: "Jessica Williams",
    cashier: "Bob Johnson",
    customer: "Carol Davis",
    amount: 1800,
    paymentMethod: "QR Code",
    status: "Refunded",
    date: "Jul 31 at 7:45 am",
    items: [{ name: "Premium Whisky", quantity: 1, price: 5000 }],
    channel: "Mobile App",
  },
  {
    id: "#1005GY",
    store: "Main Store",
    adminId: 1,
    adminName: "Sarah Johnson",
    cashier: "John Doe",
    customer: "David Brown",
    amount: 750,
    paymentMethod: "Bank Transfer",
    status: "Pending",
    date: "Jul 30 at 11:01 am",
    items: [{ name: "Coca-Cola 35cl", quantity: 3, price: 250 }],
    channel: "POS System",
  },
]

export default function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStore, setSelectedStore] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("all")
  const [selectedAdmin, setSelectedAdmin] = useState("all")
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  // Filter transactions
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.cashier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.adminName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStore = selectedStore === "all" || transaction.store === selectedStore
    const matchesStatus = selectedStatus === "all" || transaction.status === selectedStatus
    const matchesPaymentMethod = selectedPaymentMethod === "all" || transaction.paymentMethod === selectedPaymentMethod
    const matchesAdmin = selectedAdmin === "all" || transaction.adminName === selectedAdmin

    return matchesSearch && matchesStore && matchesStatus && matchesPaymentMethod && matchesAdmin
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return (
          <Badge className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100 text-xs">Completed</Badge>
        )
      case "Pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100 text-xs">Pending</Badge>
        )
      case "Refunded":
        return <Badge className="bg-red-100 text-red-800 border-red-200 hover:bg-red-100 text-xs">Refunded</Badge>
      case "Cancelled":
        return (
          <Badge variant="secondary" className="text-xs">
            Cancelled
          </Badge>
        )
      default:
        return (
          <Badge variant="secondary" className="text-xs">
            {status}
          </Badge>
        )
    }
  }

  const handleViewTransaction = (transaction: any) => {
    setSelectedTransaction(transaction)
    setIsDetailsOpen(true)
  }

  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0)
  const completedTransactions = transactions.filter((t) => t.status === "Completed").length

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-600 mt-1">Track orders across all stores and admins</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-sm bg-transparent">
            <Calendar className="mr-2 h-4 w-4" />
            Today
          </Button>
          <Button variant="outline" size="sm" className="text-sm bg-transparent">
            Export
          </Button>
          <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white text-sm">
            Create order
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-6 gap-6 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">Today</span>
          </div>
          <div className="text-sm text-gray-600 mb-1">Orders</div>
          <div className="text-2xl font-semibold">{transactions.length}</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Items ordered</div>
          <div className="text-2xl font-semibold">
            {transactions.reduce((sum, t) => sum + t.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0)}
          </div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Returns</div>
          <div className="text-2xl font-semibold">
            ₦
            {transactions
              .filter((t) => t.status === "Refunded")
              .reduce((sum, t) => sum + t.amount, 0)
              .toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Orders fulfilled</div>
          <div className="text-2xl font-semibold">{completedTransactions}</div>
          <div className="text-sm text-gray-500">—</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Total revenue</div>
          <div className="text-2xl font-semibold">₦{totalRevenue.toLocaleString()}</div>
          <div className="flex items-center text-sm text-green-600 mt-1">
            <TrendingUp className="h-3 w-3 mr-1" />
            +12.5%
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Average value</div>
          <div className="text-2xl font-semibold">
            ₦{Math.round(totalRevenue / transactions.length).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">—</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 mb-4 border-b border-gray-200">
        <button className="pb-3 text-sm font-medium text-gray-900 border-b-2 border-gray-900">All</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Unfulfilled</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Unpaid</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Open</button>
        <button className="pb-3 text-sm text-gray-500 hover:text-gray-700">Archived</button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search orders, customer, or admin..."
            className="pl-10 text-sm border-gray-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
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
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32 border-gray-300 text-sm">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Refunded">Refunded</SelectItem>
            <SelectItem value="Cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
          <SelectTrigger className="w-40 border-gray-300 text-sm">
            <SelectValue placeholder="Payment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Methods</SelectItem>
            <SelectItem value="Cash">Cash</SelectItem>
            <SelectItem value="Card">Card</SelectItem>
            <SelectItem value="QR Code">QR Code</SelectItem>
            <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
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

      {/* Orders Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-8 px-4 py-3">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Channel
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Payment status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Store/Admin
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-blue-600">{transaction.id}</div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{transaction.date}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{transaction.customer}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{transaction.channel}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">₦{transaction.amount.toLocaleString()}</td>
                <td className="px-4 py-3">{getStatusBadge(transaction.status)}</td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {transaction.items.reduce((sum, item) => sum + item.quantity, 0)} items
                </td>
                <td className="px-4 py-3">
                  <div className="text-sm text-gray-900">{transaction.store}</div>
                  <div className="text-xs text-gray-500">{transaction.adminName}</div>
                </td>
                <td className="px-4 py-3 text-right">
                  <Button variant="ghost" size="sm" onClick={() => handleViewTransaction(transaction)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transaction Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Order Details - {selectedTransaction?.id}</DialogTitle>
            <DialogDescription>Complete information about this order</DialogDescription>
          </DialogHeader>
          {selectedTransaction && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Order ID</label>
                  <p className="font-mono text-sm">{selectedTransaction.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Status</label>
                  <div className="mt-1">{getStatusBadge(selectedTransaction.status)}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Store</label>
                  <p className="text-sm">{selectedTransaction.store}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Admin</label>
                  <p className="text-sm">{selectedTransaction.adminName}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Cashier</label>
                  <p className="text-sm">{selectedTransaction.cashier}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Customer</label>
                  <p className="text-sm">{selectedTransaction.customer}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Payment Method</label>
                  <p className="text-sm">{selectedTransaction.paymentMethod}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Channel</label>
                  <p className="text-sm">{selectedTransaction.channel}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Items</label>
                <div className="mt-2 space-y-2">
                  {selectedTransaction.items.map((item: any, index: number) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <div>
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-sm text-gray-500 ml-2">x{item.quantity}</span>
                      </div>
                      <span className="text-sm font-medium">₦{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t">
                <span className="text-lg font-medium">Total Amount</span>
                <span className="text-lg font-bold">₦{selectedTransaction.amount.toLocaleString()}</span>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Date & Time</label>
                <p className="text-sm">{selectedTransaction.date}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
