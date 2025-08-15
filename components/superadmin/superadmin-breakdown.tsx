"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Store, TrendingUp } from "lucide-react"

const storeData = [
  {
    id: 1,
    name: "Main Store",
    admin: "Sarah Johnson",
    revenue: "₦2,450,000",
    orders: 156,
    customers: 234,
    products: 45,
    status: "Active",
    growth: "+8.2%",
  },
  {
    id: 2,
    name: "Branch Store",
    admin: "Michael Chen",
    revenue: "₦3,200,000",
    orders: 203,
    customers: 189,
    products: 67,
    status: "Active",
    growth: "+15.4%",
  },
  {
    id: 3,
    name: "Mall Kiosk",
    admin: "Jessica Williams",
    revenue: "₦890,000",
    orders: 67,
    customers: 98,
    products: 23,
    status: "Active",
    growth: "+3.1%",
  },
]

export function SuperAdminBreakdown() {
  return (
    <Card className="bg-white border">
      <CardHeader className="p-3 pb-2">
        <CardTitle className="text-sm font-medium">Store Performance</CardTitle>
        <p className="text-xs text-gray-600">Overview of all store locations and their metrics</p>
      </CardHeader>
      <CardContent className="p-3 pt-0">
        <div className="space-y-2">
          {storeData.map((store) => (
            <div key={store.id} className="flex items-center justify-between p-2 rounded border hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-blue-100 rounded">
                  <Store className="h-3 w-3 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-medium text-gray-900">{store.name}</h4>
                    <Badge className="bg-green-100 text-green-700 text-xs px-1.5 py-0.5">{store.status}</Badge>
                  </div>
                  <p className="text-xs text-gray-600">Managed by {store.admin}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="text-center">
                  <div className="font-medium text-gray-900">{store.revenue}</div>
                  <div className="text-gray-500">Revenue</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-900">{store.orders}</div>
                  <div className="text-gray-500">Orders</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-900">{store.customers}</div>
                  <div className="text-gray-500">Customers</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-900">{store.products}</div>
                  <div className="text-gray-500">Products</div>
                </div>
                <div className="flex items-center text-green-600">
                  <TrendingUp className="h-2.5 w-2.5 mr-1" />
                  <span className="font-medium">{store.growth}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
