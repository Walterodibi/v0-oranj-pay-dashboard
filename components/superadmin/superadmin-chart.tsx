"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { time: "00", current: 0, previous: 0 },
  { time: "02", current: 5000, previous: 3000 },
  { time: "04", current: 8000, previous: 6000 },
  { time: "06", current: 12000, previous: 9000 },
  { time: "08", current: 18000, previous: 15000 },
  { time: "10", current: 25000, previous: 20000 },
  { time: "12", current: 32000, previous: 28000 },
  { time: "14", current: 28000, previous: 25000 },
  { time: "16", current: 35000, previous: 30000 },
  { time: "18", current: 42000, previous: 35000 },
  { time: "20", current: 38000, previous: 32000 },
  { time: "22", current: 30000, previous: 25000 },
]

export function SuperAdminChart() {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Total sales over time</CardTitle>
        <div className="text-3xl font-bold">₦2,450,000</div>
        <div className="text-sm text-gray-500">₦ NGN</div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="time" axisLine={false} tickLine={false} className="text-xs" />
              <YAxis hide />
              <Tooltip
                formatter={(value: any, name: string) => [
                  `₦${value.toLocaleString()}`,
                  name === "current" ? "15 Aug 2025" : "14 Aug 2025",
                ]}
                labelFormatter={(label) => `${label}:00`}
              />
              <Line
                type="monotone"
                dataKey="current"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "#3b82f6" }}
              />
              <Line
                type="monotone"
                dataKey="previous"
                stroke="#d1d5db"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center gap-4 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-blue-500"></div>
            <span className="text-gray-600">15 Aug 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-gray-300 border-dashed"></div>
            <span className="text-gray-600">14 Aug 2025</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
