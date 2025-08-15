"use client"

import { useState } from "react"
import { Calendar, Users, TrendingUp, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SuperAdminChart } from "@/components/superadmin/superadmin-chart"
import { SuperAdminBreakdown } from "@/components/superadmin/superadmin-breakdown"

export default function SuperAdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("today")

  const tasks = [
    {
      id: 1,
      title: "Review pending admin applications",
      description: "3 new applications waiting for approval",
      priority: "high",
      dueDate: "Today",
      completed: false,
      icon: Users,
    },
    {
      id: 2,
      title: "Update payment gateway settings",
      description: "Configure new payment methods for stores",
      priority: "medium",
      dueDate: "Tomorrow",
      completed: false,
      icon: CheckCircle,
    },
    {
      id: 3,
      title: "Generate monthly revenue report",
      description: "Compile data from all stores and admins",
      priority: "low",
      dueDate: "This week",
      completed: true,
      icon: TrendingUp,
    },
    {
      id: 4,
      title: "System maintenance scheduled",
      description: "Backup database and update security patches",
      priority: "high",
      dueDate: "Friday",
      completed: false,
      icon: AlertCircle,
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700"
      case "medium":
        return "bg-yellow-100 text-yellow-700"
      case "low":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-lg font-medium text-gray-900">Dashboard</h1>
          <div className="flex items-center gap-2 mt-1">
            <Calendar className="h-3 w-3 text-gray-500" />
            <span className="text-xs text-gray-600">Jan 16, 2024</span>
            <div className="flex items-center gap-1 ml-4">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span className="text-xs text-gray-600">12 live visitors right now</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            <Calendar className="mr-1 h-2.5 w-2.5" />
            Today
          </Button>
          <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent px-2">
            Export
          </Button>
        </div>
      </div>

      {/* Stats - Ultra compact */}
      <div className="grid grid-cols-4 gap-3 mb-3">
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Total Revenue</div>
          <div className="text-base font-bold">₦8,540,000</div>
          <div className="flex items-center text-xs text-green-600 mt-0.5">
            <TrendingUp className="h-2.5 w-2.5 mr-1" />
            +12.5%
          </div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Active Stores</div>
          <div className="text-base font-bold">12</div>
          <div className="text-xs text-gray-500">3 regions</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Total Orders</div>
          <div className="text-base font-bold">426</div>
          <div className="text-xs text-gray-500">Today</div>
        </div>
        <div className="bg-white p-2 rounded border">
          <div className="text-xs text-gray-600">Active Admins</div>
          <div className="text-base font-bold">8</div>
          <div className="text-xs text-gray-500">Online now</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Chart */}
        <div className="lg:col-span-2">
          <SuperAdminChart />
        </div>

        {/* Tasks */}
        <div className="bg-white rounded border">
          <div className="p-3 border-b">
            <h3 className="text-sm font-medium">Tasks & Alerts</h3>
            <p className="text-xs text-gray-600">Important items requiring attention</p>
          </div>
          <div className="p-3 space-y-2">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-start gap-2 p-2 rounded hover:bg-gray-50">
                <div className={`p-1 rounded ${task.completed ? "bg-green-100" : "bg-gray-100"}`}>
                  <task.icon className={`h-3 w-3 ${task.completed ? "text-green-600" : "text-gray-600"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4
                      className={`text-xs font-medium ${task.completed ? "line-through text-gray-500" : "text-gray-900"}`}
                    >
                      {task.title}
                    </h4>
                    <Badge className={`${getPriorityColor(task.priority)} text-xs px-1.5 py-0.5`}>
                      {task.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mt-0.5">{task.description}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="h-2.5 w-2.5 text-gray-400" />
                    <span className="text-xs text-gray-500">{task.dueDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="mt-3">
        <SuperAdminBreakdown />
      </div>
    </div>
  )
}
