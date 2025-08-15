"use client"

import { useState } from "react"
import { Download, Calendar, Filter, FileText, BarChart3, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

// Mock reports data
const reports = [
  {
    id: 1,
    name: "Sales Report",
    description: "Daily sales performance across all stores",
    type: "Sales",
    frequency: "Daily",
    lastGenerated: "2024-01-15 09:00 AM",
    status: "Ready",
    size: "2.4 MB",
  },
  {
    id: 2,
    name: "Inventory Report",
    description: "Stock levels and inventory movements",
    type: "Inventory",
    frequency: "Weekly",
    lastGenerated: "2024-01-14 06:00 PM",
    status: "Ready",
    size: "1.8 MB",
  },
  {
    id: 3,
    name: "Customer Analytics",
    description: "Customer behavior and loyalty insights",
    type: "Analytics",
    frequency: "Monthly",
    lastGenerated: "2024-01-01 12:00 PM",
    status: "Generating",
    size: "3.2 MB",
  },
  {
    id: 4,
    name: "Financial Summary",
    description: "Revenue, expenses, and profit analysis",
    type: "Financial",
    frequency: "Monthly",
    lastGenerated: "2024-01-01 08:00 AM",
    status: "Ready",
    size: "1.5 MB",
  },
]

export default function ReportsPage() {
  const [selectedType, setSelectedType] = useState("all")
  const [selectedFrequency, setSelectedFrequency] = useState("all")

  // Filter reports
  const filteredReports = reports.filter((report) => {
    const matchesType = selectedType === "all" || report.type === selectedType
    const matchesFrequency = selectedFrequency === "all" || report.frequency === selectedFrequency

    return matchesType && matchesFrequency
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ready":
        return "bg-green-100 text-green-700 border-green-200"
      case "Generating":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Failed":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Sales":
        return "bg-green-100 text-green-700 border-green-200"
      case "Inventory":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Analytics":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "Financial":
        return "bg-orange-100 text-orange-700 border-orange-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Reports</h1>
          <p className="text-gray-600">Generate and download comprehensive business reports</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Schedule Report
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <FileText className="mr-2 h-4 w-4" />
            Custom Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reports.length}</div>
            <div className="text-xs text-gray-500">Available reports</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ready Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {reports.filter((r) => r.status === "Ready").length}
            </div>
            <div className="text-xs text-gray-500">Ready to download</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Scheduled Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">8</div>
            <div className="text-xs text-gray-500">Auto-generated</div>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Downloads Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">24</div>
            <div className="text-xs text-gray-500">Reports downloaded</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Report Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Sales">Sales</SelectItem>
            <SelectItem value="Inventory">Inventory</SelectItem>
            <SelectItem value="Analytics">Analytics</SelectItem>
            <SelectItem value="Financial">Financial</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedFrequency} onValueChange={setSelectedFrequency}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Frequency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Frequencies</SelectItem>
            <SelectItem value="Daily">Daily</SelectItem>
            <SelectItem value="Weekly">Weekly</SelectItem>
            <SelectItem value="Monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          More Filters
        </Button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReports.map((report) => (
          <Card key={report.id} className="bg-white hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{report.name}</CardTitle>
                    <Badge className={`${getTypeColor(report.type)} text-xs mt-1`}>{report.type}</Badge>
                  </div>
                </div>
                <Badge className={`${getStatusColor(report.status)} text-xs`}>{report.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">{report.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Frequency:</span>
                  <span>{report.frequency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Last Generated:</span>
                  <span>{report.lastGenerated}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Size:</span>
                  <span>{report.size}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button
                  size="sm"
                  className="flex-1"
                  disabled={report.status !== "Ready"}
                  variant={report.status === "Ready" ? "default" : "outline"}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
                <Button size="sm" variant="outline">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Preview
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Report Usage Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Sales Reports</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "80%" }} />
                  </div>
                  <span className="text-sm font-medium">80%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Inventory Reports</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "65%" }} />
                  </div>
                  <span className="text-sm font-medium">65%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Financial Reports</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: "45%" }} />
                  </div>
                  <span className="text-sm font-medium">45%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Recent Downloads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Daily Sales Report</div>
                  <div className="text-xs text-gray-500">Downloaded 2 hours ago</div>
                </div>
                <Badge variant="outline" className="text-xs">
                  PDF
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Inventory Summary</div>
                  <div className="text-xs text-gray-500">Downloaded 5 hours ago</div>
                </div>
                <Badge variant="outline" className="text-xs">
                  Excel
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Customer Analytics</div>
                  <div className="text-xs text-gray-500">Downloaded yesterday</div>
                </div>
                <Badge variant="outline" className="text-xs">
                  PDF
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
