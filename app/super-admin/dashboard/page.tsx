"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpRight, TrendingUp, ShoppingBag, Calendar, Megaphone, Circle } from "lucide-react"

export default function SuperAdminDashboard() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Home</h1>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="last-30-days">
            <SelectTrigger className="w-40 h-8 text-sm bg-white border-gray-300">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="last-7-days">Last 7 days</SelectItem>
              <SelectItem value="last-90-days">Last 90 days</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-channels">
            <SelectTrigger className="w-32 h-8 text-sm bg-white border-gray-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-channels">All channels</SelectItem>
              <SelectItem value="online-store">Online Store</SelectItem>
              <SelectItem value="pos">Point of Sale</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-300 rounded text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-gray-700">0 live visitors</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">Sessions</CardTitle>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <TrendingUp className="h-4 w-4 text-gray-400" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-900 mb-1">916</div>
            <div className="flex items-center text-sm">
              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">63%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">Total sales</CardTitle>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <TrendingUp className="h-4 w-4 text-gray-400" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-900 mb-1">NGN 183,666.75</div>
            <div className="flex items-center text-sm">
              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">232%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">Orders</CardTitle>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <TrendingUp className="h-4 w-4 text-gray-400" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-900 mb-1">5</div>
            <div className="flex items-center text-sm">
              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">150%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-gray-600">Conversion rate</CardTitle>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <TrendingUp className="h-4 w-4 text-gray-400" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-2xl font-bold text-gray-900 mb-1">0.55%</div>
            <div className="flex items-center text-sm">
              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">53%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border border-gray-200 shadow-sm">
        <CardContent className="p-6">
          <ChartAreaInteractive />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders to fulfill card */}
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-blue-600" />
                </div>
                <span className="text-lg font-medium text-gray-900">3 orders to fulfill</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks progress card */}
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Circle className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-600">0 of 6 tasks complete</span>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Grow your audience</h3>
              <p className="text-sm text-gray-600 mb-4">Reach more shoppers and increase traffic to your store.</p>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-3">
                  <Megaphone className="h-5 w-5 text-pink-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 mb-3">
                      <strong>First task:</strong> Offer a first purchase upsell
                    </p>
                    <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white">
                      Get started
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border border-gray-200 shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-medium text-gray-900 mb-2">
            Customers can now sign-in with their Google or Facebook accounts
          </h3>
          <p className="text-sm text-gray-600">
            Add trusted, fast social sign-in options to convert more signed-in buyers. That means more personalized
            experiences, more repeat purchases, and easier returns.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
