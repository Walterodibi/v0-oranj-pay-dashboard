"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Store, Users, Package, ShoppingCart } from "lucide-react"

export function SuperAdminBreakdown() {
  const breakdownData = [
    {
      title: "Active Stores",
      value: "12",
      change: "+2",
      icon: Store,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Customers",
      value: "2,847",
      change: "+156",
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Products",
      value: "1,234",
      change: "+45",
      icon: Package,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Orders Today",
      value: "89",
      change: "+12",
      icon: ShoppingCart,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">System Overview</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {breakdownData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 ${item.bgColor} rounded flex items-center justify-center`}>
                  <item.icon className={`h-3 w-3 ${item.color}`} />
                </div>
                <span className="text-xs font-medium">{item.title}</span>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold">{item.value}</div>
                <Badge variant="outline" className="text-xs px-1 py-0 text-green-600">
                  {item.change}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
