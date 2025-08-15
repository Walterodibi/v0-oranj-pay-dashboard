"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function SuperAdminBreakdown() {
  const breakdownItems = [
    { label: "Gross revenue", value: "₦2,450,000", color: "text-blue-600" },
    { label: "Discounts", value: "₦125,000", color: "text-blue-600" },
    { label: "Returns", value: "₦45,000", color: "text-blue-600" },
    { label: "Net revenue", value: "₦2,280,000", color: "text-blue-600" },
    { label: "Transaction fees", value: "₦68,400", color: "text-blue-600" },
    { label: "Processing fees", value: "₦22,800", color: "text-blue-600" },
    { label: "Taxes", value: "₦228,000", color: "text-blue-600" },
    { label: "Total revenue", value: "₦1,961,800", color: "text-blue-600" },
  ]

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Total revenue breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {breakdownItems.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className={`text-sm ${item.color}`}>{item.label}</span>
              <div className="flex items-center gap-2">
                <span className="font-medium">{item.value}</span>
                <span className="text-gray-400">—</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
