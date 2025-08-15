"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp } from "lucide-react"

export function SuperAdminChart() {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Revenue Overview</CardTitle>
          <Badge variant="outline" className="text-xs px-1.5 py-0.5">
            Last 30 days
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold">₦8,540,000</div>
              <div className="flex items-center text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12.5% from last month
              </div>
            </div>
          </div>

          {/* Simple chart representation */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Week 1</span>
              <span className="font-medium">₦2,100,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: "75%" }}></div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Week 2</span>
              <span className="font-medium">₦2,300,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }}></div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Week 3</span>
              <span className="font-medium">₦2,040,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "70%" }}></div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Week 4</span>
              <span className="font-medium">₦2,100,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: "75%" }}></div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
