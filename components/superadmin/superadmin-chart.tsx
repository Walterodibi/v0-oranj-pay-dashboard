"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function SuperAdminChart() {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Total revenue over time</CardTitle>
        <div className="text-3xl font-bold">₦2,450,000</div>
        <div className="text-sm text-gray-500">₦ 50,000</div>
      </CardHeader>
      <CardContent>
        <div className="h-64 relative">
          {/* Chart placeholder - would use a real chart library */}
          <svg className="w-full h-full" viewBox="0 0 600 200">
            {/* Grid lines */}
            <defs>
              <pattern id="grid" width="50" height="40" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 40" fill="none" stroke="#f3f4f6" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Chart line */}
            <polyline
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              points="0,180 50,160 100,140 150,120 200,100 250,90 300,85 350,80 400,75 450,70 500,65 550,60 600,55"
            />

            {/* Data points */}
            <circle cx="300" cy="85" r="3" fill="#3b82f6" />
            <circle cx="450" cy="70" r="3" fill="#3b82f6" />
          </svg>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 px-4">
            <span>00</span>
            <span>02</span>
            <span>04</span>
            <span>06</span>
            <span>08</span>
            <span>10</span>
            <span>12</span>
            <span>14</span>
            <span>16</span>
            <span>18</span>
            <span>20</span>
            <span>22</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-blue-500"></div>
            <span className="text-blue-600">15 Aug 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-gray-300"></div>
            <span className="text-gray-500">14 Aug 2025</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
