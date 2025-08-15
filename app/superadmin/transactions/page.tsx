"use client"

import { useState } from "react"
import { Search, Download, Filter, Eye, Calendar, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
  {
    id: "TXN-004",
    store: "Main Store",
    cashier: "John Doe",
    customer: "David Brown",
    amount: 8500,
    paymentMethod: "Bank Transfer",
    status: "Completed",
    date: "2024-01-14 03:15 PM",
    items: [
      { name: "Coca-Cola", quantity: 10, price: 250 },
      { name: "Chivita Juice", quantity: 12, price: 500 },
    ],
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700 border-green-200"
      case "Pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Refunded":
        return "bg-red-100 text-red-700 border-red-200"
      case "Cancelled":
        return "bg-gray-100 text-gray-700 border-gray-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const handleViewTransaction = (transaction: any) => {
    setSelectedTransaction(transaction)
    setIsDetailsOpen(true)
  }

  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0)
  const completedTransactions = transactions.filter((t) => t.status === "Completed").length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Transactions</h1>
          <p className="text-gray-600">Monitor all transactions across stores in real-time</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Date Range
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{transactions.length}</div>
            <div className="text-xs text-gray-500">All time</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₦{totalRevenue.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12.5% from last month
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{completedTransactions}</div>
            <div className="text-xs text-gray-500">Successful transactions</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Average Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              ₦{Math.round(totalRevenue / transactions.length).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Per transaction</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search transactions..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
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
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32">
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
          <SelectTrigger className="w-40">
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
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          More Filters
        </Button>
      </div>

      {/* Transactions Table */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Transactions ({filteredTransactions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Transaction ID</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Store</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Cashier</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Customer</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Amount</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Payment Method</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Date</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div className="font-mono text-sm font-medium">{transaction.id}</div>
                    </td>
                    <td className="py-4">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {transaction.store}
                      </Badge>
                    </td>
                    <td className="py-4 text-sm">{transaction.cashier}</td>
                    <td className="py-4 text-sm">{transaction.customer}</td>
                    <td className="py-4 font-medium">₦{transaction.amount.toLocaleString()}</td>
                    <td className="py-4">
                      <Badge variant="outline" className="text-xs">
                        {transaction.paymentMethod}
                      </Badge>
                    </td>
                    <td className="py-4">
                      <Badge className={`${getStatusColor(transaction.status)} text-xs`}>{transaction.status}</Badge>
                    </td>
                    <td className="py-4 text-sm text-gray-600">{transaction.date}</td>
                    <td className="py-4">
                      <Button variant="ghost" size="sm" onClick={() => handleViewTransaction(transaction)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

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
                  <Badge className={`${getStatusColor(selectedTransaction.status)} text-xs mt-1`}>
                    {selectedTransaction.status}
                  </Badge>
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
