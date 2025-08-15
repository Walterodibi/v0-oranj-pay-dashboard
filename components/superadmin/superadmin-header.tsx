"use client"

import { Search, Bell, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface SuperAdminHeaderProps {
  onMenuClick: () => void
}

export function SuperAdminHeader({ onMenuClick }: SuperAdminHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-800 h-12 overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-full animate-pulse"></div>
        <div
          className="absolute top-2 right-20 w-16 h-16 bg-gradient-to-br from-blue-500/15 to-blue-600/5 rounded-full animate-bounce"
          style={{ animationDuration: "3s" }}
        ></div>
        <div
          className="absolute -top-2 right-40 w-12 h-12 bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-full animate-ping"
          style={{ animationDuration: "4s" }}
        ></div>
        <div
          className="absolute top-1 -left-2 w-20 h-20 bg-gradient-to-br from-teal-500/15 to-teal-600/5 rounded-full animate-pulse"
          style={{ animationDuration: "2s" }}
        ></div>
      </div>

      <div className="relative flex items-center justify-between h-full px-3">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-white hover:bg-gray-700 h-7 w-7 p-0"
            onClick={onMenuClick}
          >
            <Menu className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">O</span>
            </div>
            <span className="text-white font-semibold text-sm">OranjPay</span>
            <span className="text-gray-400 text-xs bg-gray-700 px-2 py-0.5 rounded hidden sm:block">SuperAdmin</span>
          </div>
        </div>

        <div className="flex-1 max-w-sm mx-6">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
            <Input
              placeholder="Search"
              className="pl-8 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:bg-gray-600 focus:border-gray-500 h-7 text-sm"
            />
            <div className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">
              <kbd className="bg-gray-600 px-1 py-0.5 rounded text-xs">⌘K</kbd>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-700 h-7 w-7 p-0">
            <Bell className="h-3.5 w-3.5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 text-white hover:bg-gray-700 h-7 px-2">
                <Avatar className="h-5 w-5">
                  <AvatarImage src="/placeholder.svg?height=20&width=20" />
                  <AvatarFallback className="bg-teal-500 text-white text-xs">SA</AvatarFallback>
                </Avatar>
                <span className="hidden sm:block text-xs">SuperAdmin</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem className="text-sm">Profile</DropdownMenuItem>
              <DropdownMenuItem className="text-sm">Settings</DropdownMenuItem>
              <DropdownMenuItem className="text-sm">Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
