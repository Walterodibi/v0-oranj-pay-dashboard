"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, UserCheck, Ban, CreditCard, MoreHorizontal, Copy, Building2, Wallet } from "lucide-react"
import Link from "next/link"

export default function MerchantDetailPage({ params }: { params: { merchantId: string } }) {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock merchant data
  const merchant = {
    id: params.merchantId,
    name: "Bloom Fashion Store",
    logo: "/placeholder.svg?height=60&width=60",
    status: "active",
    owner: { name: "Sarah Johnson", email: "sarah@bloomfashion.com", phone: "+234 801 234 5678" },
    businessInfo: {
      legalName: "Bloom Fashion Limited",
      rcNumber: "RC123456789",
      address: "123 Victoria Island, Lagos, Nigeria",
      industry: "Fashion & Retail",
    },
    kyc: {
      status: "verified",
      level: "Tier 2",
      verifiedAt: "2024-01-15",
      documents: ["CAC Certificate", "Tax ID", "Bank Statement"],
    },
    settlement: {
      bankName: "First Bank of Nigeria",
      accountNumber: "0123456789",
      subaccountId: "FLW_SUB_123456",
      payoutCycle: "T+1",
      mdr: "1.5%",
    },
    stores: 3,
    terminals: 5,
    lastHeartbeat: "2 minutes ago",
    kpis: {
      grossSales: 2450000,
      orders: 1256,
      refunds: 45000,
      walletBalance: 125000,
      pendingPayouts: 45000,
      chargebackRate: 0.2,
      lastActivity: "2 hours ago",
    },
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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/super-admin/merchants">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Merchants
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <img src={merchant.logo || "/placeholder.svg"} alt={merchant.name} className="h-12 w-12 rounded-full" />
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">{merchant.name}</h1>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">{merchant.id}</span>
                <Button variant="ghost" size="sm">
                  <Copy className="h-4 w-4" />
                </Button>
                {getStatusBadge(merchant.status)}
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <UserCheck className="h-4 w-4 mr-2" />
            Impersonate
          </Button>
          <Button variant="outline" size="sm">
            <CreditCard className="h-4 w-4 mr-2" />
            Run Payout
          </Button>
          <Button variant="outline" size="sm">
            <Ban className="h-4 w-4 mr-2" />
            Suspend
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Gross Sales</div>
            <div className="text-xl font-bold text-gray-900">₦{merchant.kpis.grossSales.toLocaleString()}</div>
            <div className="text-xs text-green-600">+15% vs last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Orders</div>
            <div className="text-xl font-bold text-gray-900">{merchant.kpis.orders.toLocaleString()}</div>
            <div className="text-xs text-green-600">+8% vs last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Refunds</div>
            <div className="text-xl font-bold text-gray-900">₦{merchant.kpis.refunds.toLocaleString()}</div>
            <div className="text-xs text-red-600">2.1% of sales</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Wallet Balance</div>
            <div className="text-xl font-bold text-gray-900">₦{merchant.kpis.walletBalance.toLocaleString()}</div>
            <div className="text-xs text-gray-500">Available now</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Pending Payouts</div>
            <div className="text-xl font-bold text-orange-600">₦{merchant.kpis.pendingPayouts.toLocaleString()}</div>
            <div className="text-xs text-gray-500">Next: Tomorrow</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Chargeback Rate</div>
            <div className="text-xl font-bold text-green-600">{merchant.kpis.chargebackRate}%</div>
            <div className="text-xs text-gray-500">Industry avg: 0.8%</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm font-medium text-gray-600">Last Activity</div>
            <div className="text-xl font-bold text-gray-900">{merchant.kpis.lastActivity}</div>
            <div className="text-xs text-green-600">Online now</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-9">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="wallet">Wallet & Payouts</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="users">Users & Roles</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="risk">Risk & Compliance</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="logs">Logs & Audit</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Business Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Business Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-600">Legal Name</div>
                  <div className="text-sm text-gray-900">{merchant.businessInfo.legalName}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">RC Number</div>
                  <div className="text-sm text-gray-900">{merchant.businessInfo.rcNumber}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">Address</div>
                  <div className="text-sm text-gray-900">{merchant.businessInfo.address}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">Industry</div>
                  <div className="text-sm text-gray-900">{merchant.businessInfo.industry}</div>
                </div>
              </CardContent>
            </Card>

            {/* KYC Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5" />
                  KYC Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Status</span>
                  <Badge className="bg-green-100 text-green-800">Verified</Badge>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">Level</div>
                  <div className="text-sm text-gray-900">{merchant.kyc.level}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">Verified Date</div>
                  <div className="text-sm text-gray-900">{merchant.kyc.verifiedAt}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">Documents</div>
                  <div className="text-sm text-gray-900">{merchant.kyc.documents.join(", ")}</div>
                </div>
              </CardContent>
            </Card>

            {/* Settlement Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="h-5 w-5" />
                  Settlement Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-600">Bank</div>
                  <div className="text-sm text-gray-900">{merchant.settlement.bankName}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">Account Number</div>
                  <div className="text-sm text-gray-900">{merchant.settlement.accountNumber}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">Payout Cycle</div>
                  <div className="text-sm text-gray-900">{merchant.settlement.payoutCycle}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">MDR</div>
                  <div className="text-sm text-gray-900">{merchant.settlement.mdr}</div>
                </div>
              </CardContent>
            </Card>

            {/* Stores & Devices */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Stores & Devices
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Stores</span>
                  <span className="text-sm text-gray-900">{merchant.stores}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Terminals</span>
                  <span className="text-sm text-gray-900">{merchant.terminals}</span>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600">Last Heartbeat</div>
                  <div className="text-sm text-green-600">{merchant.lastHeartbeat}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Orders Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Orders management interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wallet">
          <Card>
            <CardHeader>
              <CardTitle>Wallet & Payouts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Wallet and payouts management interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Merchant settings interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Users & Roles</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Users and roles management interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle>Integrations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Integrations management interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risk">
          <Card>
            <CardHeader>
              <CardTitle>Risk & Compliance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Risk and compliance interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <CardTitle>Inventory & Catalog</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Inventory and catalog interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle>Logs & Audit</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Logs and audit trail interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
