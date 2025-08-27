"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Filter, Download, Plus, MoreHorizontal, Eye, UserCheck, Ban, CreditCard, Copy } from "lucide-react"
import Link from "next/link"

export default function MerchantsPage() {
  const router = useRouter()
  const [selectedMerchants, setSelectedMerchants] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [kycFilter, setKycFilter] = useState("all")

  const merchants = [
    {
      id: "MERCH001",
      name: "Bloom Fashion Store",
      logo: "/placeholder.svg?height=40&width=40",
      owner: { name: "Sarah Johnson", email: "sarah@bloomfashion.com" },
      status: "active",
      kyc: "verified",
      stores: 3,
      orders: 1256,
      grossSales: 2450000,
      walletBalance: 125000,
      pendingPayout: 45000,
      lastActivity: "2 hours ago",
    },
    {
      id: "MERCH002",
      name: "Tech Hub Electronics",
      logo: "/placeholder.svg?height=40&width=40",
      owner: { name: "Michael Chen", email: "mike@techhub.ng" },
      status: "active",
      kyc: "verified",
      stores: 2,
      orders: 892,
      grossSales: 1890000,
      walletBalance: 89000,
      pendingPayout: 32000,
      lastActivity: "1 day ago",
    },
    {
      id: "MERCH003",
      name: "Mama's Kitchen",
      logo: "/placeholder.svg?height=40&width=40",
      owner: { name: "Grace Adebayo", email: "grace@mamaskitchen.ng" },
      status: "pending",
      kyc: "unverified",
      stores: 1,
      orders: 234,
      grossSales: 450000,
      walletBalance: 12000,
      pendingPayout: 0,
      lastActivity: "3 days ago",
    },
    {
      id: "MERCH004",
      name: "AutoParts Direct",
      logo: "/placeholder.svg?height=40&width=40",
      owner: { name: "David Okafor", email: "david@autoparts.ng" },
      status: "suspended",
      kyc: "verified",
      stores: 4,
      orders: 567,
      grossSales: 890000,
      walletBalance: 0,
      pendingPayout: 0,
      lastActivity: "1 week ago",
    },
  ]

  const filteredMerchants = merchants.filter((merchant) => {
    const matchesSearch =
      merchant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      merchant.owner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      merchant.owner.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      merchant.id.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || merchant.status === statusFilter
    const matchesKyc = kycFilter === "all" || merchant.kyc === kycFilter

    return matchesSearch && matchesStatus && matchesKyc
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedMerchants(filteredMerchants.map((m) => m.id))
    } else {
      setSelectedMerchants([])
    }
  }

  const handleSelectMerchant = (merchantId: string, checked: boolean) => {
    if (checked) {
      setSelectedMerchants([...selectedMerchants, merchantId])
    } else {
      setSelectedMerchants(selectedMerchants.filter((id) => id !== merchantId))
    }
  }

  const handleExport = () => {
    const csvContent = [
      [
        "Merchant ID",
        "Name",
        "Owner",
        "Email",
        "Status",
        "KYC",
        "Stores",
        "Orders",
        "Gross Sales",
        "Wallet Balance",
        "Last Activity",
      ],
      ...filteredMerchants.map((merchant) => [
        merchant.id,
        merchant.name,
        merchant.owner.name,
        merchant.owner.email,
        merchant.status,
        merchant.kyc,
        merchant.stores.toString(),
        merchant.orders.toString(),
        merchant.grossSales.toString(),
        merchant.walletBalance.toString(),
        merchant.lastActivity,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `merchants-export-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleRowClick = (merchantId: string, e: React.MouseEvent) => {
    // Don't navigate if clicking on checkbox or action buttons
    if (
      (e.target as HTMLElement).closest('input[type="checkbox"]') ||
      (e.target as HTMLElement).closest("button") ||
      (e.target as HTMLElement).closest("a")
    ) {
      return
    }
    router.push(`/super-admin/merchants/${merchantId}`)
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      suspended: "bg-red-100 text-red-800",
    }
    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const getKycBadge = (kyc: string) => {
    const variants = {
      verified: "bg-green-100 text-green-800",
      unverified: "bg-gray-100 text-gray-800",
    }
    return (
      <Badge className={variants[kyc as keyof typeof variants]}>{kyc === "verified" ? "Verified" : "Unverified"}</Badge>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Merchants</h1>
        <p className="text-sm text-gray-600 mt-1">Manage and monitor all registered merchants</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Active Merchants</div>
            <div className="text-2xl font-bold text-gray-900">1,247</div>
            <div className="text-xs text-green-600">+12% from last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Gross Sales (30d)</div>
            <div className="text-2xl font-bold text-gray-900">₦45.2M</div>
            <div className="text-xs text-green-600">+8% from last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Pending KYC</div>
            <div className="text-2xl font-bold text-orange-600">23</div>
            <div className="text-xs text-gray-500">Requires attention</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Pending Payouts</div>
            <div className="text-2xl font-bold text-gray-900">₦2.1M</div>
            <div className="text-xs text-gray-500">Across 156 merchants</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search merchants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
          <Select value={kycFilter} onValueChange={setKycFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="KYC" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All KYC</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="unverified">Unverified</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" asChild>
            <Link href="/super-admin/merchants/add">
              <Plus className="h-4 w-4 mr-2" />
              Add Merchant
            </Link>
          </Button>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedMerchants.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                {selectedMerchants.length} merchant{selectedMerchants.length > 1 ? "s" : ""} selected
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <UserCheck className="h-4 w-4 mr-2" />
                  Approve
                </Button>
                <Button variant="outline" size="sm">
                  <Ban className="h-4 w-4 mr-2" />
                  Suspend
                </Button>
                <Button variant="outline" size="sm">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Run Payout
                </Button>
                <Button variant="outline" size="sm" onClick={handleExport}>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Data Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left">
                    <Checkbox
                      checked={selectedMerchants.length === filteredMerchants.length && filteredMerchants.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Merchant</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Owner</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">KYC</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Stores</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Orders</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Gross Sales</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Wallet Balance</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Last Activity</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredMerchants.map((merchant) => (
                  <tr
                    key={merchant.id}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={(e) => handleRowClick(merchant.id, e)}
                  >
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selectedMerchants.includes(merchant.id)}
                        onCheckedChange={(checked) => handleSelectMerchant(merchant.id, checked as boolean)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={merchant.logo || "/placeholder.svg"}
                          alt={merchant.name}
                          className="h-8 w-8 rounded-full"
                        />
                        <div>
                          <div className="font-medium text-gray-900">{merchant.name}</div>
                          <div className="text-xs text-gray-500">{merchant.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{merchant.owner.name}</div>
                        <div className="text-xs text-gray-500">{merchant.owner.email}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(merchant.status)}</td>
                    <td className="px-4 py-3">{getKycBadge(merchant.kyc)}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{merchant.stores}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{merchant.orders.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">₦{merchant.grossSales.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">₦{merchant.walletBalance.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{merchant.lastActivity}</td>
                    <td className="px-4 py-3">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/super-admin/merchants/${merchant.id}`}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <UserCheck className="h-4 w-4 mr-2" />
                            Impersonate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <CreditCard className="h-4 w-4 mr-2" />
                            Run Payout
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy Merchant ID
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
