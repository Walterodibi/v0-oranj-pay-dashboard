"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpRight, TrendingUp, ShoppingBag, Calendar, Megaphone, Circle } from "lucide-react"

export default function SuperAdminDashboard() {
  return (
    <div className="bg-white min-h-full">
      <div className="px-3 sm:px-4 py-3 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <Select defaultValue="last-30-days">
              <SelectTrigger className="w-full sm:w-[130px] h-7 text-xs border-gray-300 bg-white">
                <Calendar className="h-3 w-3 mr-2 text-gray-500" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-30-days">Last 30 days</SelectItem>
                <SelectItem value="last-7-days">Last 7 days</SelectItem>
                <SelectItem value="last-90-days">Last 90 days</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all-channels">
              <SelectTrigger className="w-full sm:w-[110px] h-7 text-xs border-gray-300 bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-channels">All channels</SelectItem>
                <SelectItem value="online-store">Online Store</SelectItem>
                <SelectItem value="pos">Point of Sale</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 px-2 py-1 bg-white border border-gray-300 rounded text-xs">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span className="text-gray-700 whitespace-nowrap">0 live visitors</span>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xs font-medium text-gray-600">Sessions</h3>
                <TrendingUp className="h-3 w-3 text-gray-400" />
              </div>
              <div className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">916</div>
              <div className="flex items-center text-xs">
                <ArrowUpRight className="h-2.5 w-2.5 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">63%</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xs font-medium text-gray-600">Total sales</h3>
                <TrendingUp className="h-3 w-3 text-gray-400" />
              </div>
              <div className="text-sm sm:text-lg font-semibold text-gray-900 mb-1 break-words">NGN 183,666.75</div>
              <div className="flex items-center text-xs">
                <ArrowUpRight className="h-2.5 w-2.5 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">232%</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xs font-medium text-gray-600">Orders</h3>
                <TrendingUp className="h-3 w-3 text-gray-400" />
              </div>
              <div className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">5</div>
              <div className="flex items-center text-xs">
                <ArrowUpRight className="h-2.5 w-2.5 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">150%</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xs font-medium text-gray-600">Conversion rate</h3>
                <TrendingUp className="h-3 w-3 text-gray-400" />
              </div>
              <div className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">0.55%</div>
              <div className="flex items-center text-xs">
                <ArrowUpRight className="h-2.5 w-2.5 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">53%</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <CardContent className="p-3 sm:p-4">
            <ChartAreaInteractive />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-blue-600 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-900">3 orders to fulfill</span>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Circle className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-600">0 of 6 tasks complete</span>
                </div>
                <h3 className="font-medium text-gray-900 mb-2 text-sm">Grow your audience</h3>
                <p className="text-xs text-gray-600 mb-3">Reach more shoppers and increase traffic to your store.</p>
                <div className="bg-pink-50 rounded-lg p-3 border border-pink-100">
                  <div className="flex items-start gap-2">
                    <Megaphone className="h-4 w-4 text-pink-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 mb-2">
                        <strong>First task:</strong> Offer a first purchase upsell
                      </p>
                      <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white text-xs h-7">
                        Get started
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <CardContent className="p-3 sm:p-4">
            <h3 className="font-medium text-gray-900 mb-2 text-sm">
              Customers can now sign-in with their Google or Facebook accounts
            </h3>
            <p className="text-xs text-gray-600">
              Add trusted, fast social sign-in options to convert more signed-in buyers. That means more personalized
              experiences, more repeat purchases, and easier returns.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
