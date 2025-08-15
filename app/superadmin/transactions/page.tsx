"use client"

import { useState } from "react"
import { Search, Eye, Calendar, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

// Mock transaction data from all stores
const transactions = [
  {
    id: "TXN-001",
    store: "Main Store",
    cashier: "John Doe",
    customer: "Alice Johnson",
    amount: 2500,
    paymentMethod: "Cash",
    status: "Completed",
    date: "2024-01-15 10:30 AM",
    items: [
      { name: "Coca-Cola", quantity: 2, price: 250 },
      { name: "Chivita Juice", quantity: 4, price: 500 },
    ],
  },
  {
    id: "TXN-002",
    store: "Branch Store",
    cashier: "Alice Smith",
    customer: "Bob Wilson",
    amount: 4200,
    paymentMethod: "Card",
    status: "Completed",
    date: "2024-01-15 11:45 AM",
    items: [
      { name: "Beef Sausage", quantity: 2, price: 1200 },
      { name: "Dettol Soap", quantity: 5, price: 350 },
    ],
  },
  {
    id: "TXN-003",
    store: "Mall Kiosk",
    cashier: "Bob Johnson",
    customer: "Carol Davis",
    amount: 1800,
    paymentMethod: "QR Code",
    status: "Refunded",
    date: "2024-01-15 01:30 PM",
    items: [{ name: "Whisky", quantity: 1, price: 5000 }],
  },
]

export default function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStore, setSelectedStore] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("all")
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  // Filter transactions
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.cashier.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStore = selectedStore === "all" || transaction.store === selectedStore
    const matchesStatus = selectedStatus === "all" || transaction.status === selectedStatus
    const matchesPaymentMethod = selectedPaymentMethod === "all" || transaction.paymentMethod === selectedPaymentMethod

    return matchesSearch && matchesStore && matchesStatus && matchesPaymentMethod
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100">Completed</Badge>
      case "Pending":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100">Pending</Badge>
      case "Refunded":
        return <Badge className="bg-red-100 text-red-800 border-red-200 hover:bg-red-100">Refunded</Badge>
      case "Cancelled":
        return <Badge variant="secondary">Cancelled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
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
          <h1 className="text-2xl font-semibold text-gray-900">Transactions</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Today
          </Button>
          <Button variant="outline" size="sm">
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="text-sm font-medium text-gray-500">Total transactions</div>
          <div className="text-2xl font-semibold text-gray-900 mt-1">{transactions.length}</div>
          <div className="text-sm text-gray-500 mt-1">—</div>
        </div>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="text-sm font-medium text-gray-500">Total revenue</div>
          <div className="text-2xl font-semibold text-gray-900 mt-1">₦{totalRevenue.toLocaleString()}</div>
          <div className="flex items-center text-sm text-green-600 mt-1">
            <TrendingUp className="h-3 w-3 mr-1" />
            +12.5%
          </div>
        </div>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="text-sm font-medium text-gray-500">Completed</div>
          <div className="text-2xl font-semibold text-gray-900 mt-1">{completedTransactions}</div>
          <div className="text-sm text-gray-500 mt-1">—</div>
        </div>
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="text-sm font-medium text-gray-500">Average value</div>
          <div className="text-2xl font-semibold text-gray-900 mt-1">
            ₦{Math.round(totalRevenue / transactions.length).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 mt-1">—</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search transactions..."
            className="pl-10 border-gray-300 focus:border-gray-500 focus:ring-gray-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedStore} onValueChange={setSelectedStore}>
          <SelectTrigger className="w-40 border-gray-300">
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
          <SelectTrigger className="w-32 border-gray-300">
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
          <SelectTrigger className="w-40 border-gray-300">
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
      </div>

      {/* Transactions Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Store
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{transaction.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{transaction.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{transaction.customer}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ₦{transaction.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(transaction.status)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {transaction.items.length} items
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{transaction.store}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Button variant="ghost" size="sm" onClick={() => handleViewTransaction(transaction)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
            <DialogDescription>Complete information about this transaction</DialogDescription>
          </DialogHeader>
          {selectedTransaction && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Transaction ID</label>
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
                  <label className="text-sm font-medium text-gray-600">Cashier</label>
                  <p className="text-sm">{selectedTransaction.cashier}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Customer</label>
                  <p className="text-sm">{selectedTransaction.customer}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Payment Method</label>
                  <p className="text-sm">{selectedTransaction.paymentMethod}</p>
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
