"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const breakdownData = [
  { label: "Gross sales", value: "₦2,450,000", change: "+12.5%" },
  { label: "Discounts", value: "₦125,000", change: "+8.2%" },
  { label: "Returns", value: "₦45,000", change: "-2.1%" },
  { label: "Net sales", value: "₦2,280,000", change: "+14.3%" },
  { label: "Delivery charges", value: "₦85,000", change: "+18.7%" },
  { label: "Return fees", value: "₦12,000", change: "+5.4%" },
  { label: "Taxes", value: "₦196,000", change: "+12.1%" },
  { label: "Total sales", value: "₦2,573,000", change: "+13.8%" },
]

export function SuperAdminBreakdown() {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Total sales breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {breakdownData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-blue-600 hover:underline cursor-pointer">{item.label}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{item.value}</div>
                <div className="text-xs text-gray-500">{item.change}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
