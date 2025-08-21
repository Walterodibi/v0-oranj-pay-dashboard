"use client"

import { Search, Bell, Settings } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/contexts/auth-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function SuperAdminHeader() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-[#303030] border-b border-gray-600 px-4 py-0 h-14 flex items-center">
      <div className="flex items-center justify-between w-full">
        {/* Left side - Logo and Search */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-gradient-to-r from-orange-500 to-red-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">O</span>
            </div>
            <span className="text-white font-medium text-sm">OranjPay</span>
            <span className="text-gray-400 text-xs bg-gray-600 px-2 py-1 rounded text-[10px] font-medium">
              Super Admin
            </span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search"
              className="pl-10 pr-16 w-80 h-8 bg-[#404040] border-[#505050] text-white text-sm placeholder-gray-400 focus:bg-[#454545] focus:border-gray-400 rounded"
            />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
              <kbd className="px-1.5 py-0.5 text-[10px] text-gray-400 bg-[#505050] rounded font-medium">CTRL</kbd>
              <kbd className="ml-0.5 px-1.5 py-0.5 text-[10px] text-gray-400 bg-[#505050] rounded font-medium">K</kbd>
            </div>
          </div>
        </div>

        {/* Right side - Notifications and User */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-300 hover:text-white hover:bg-[#404040]">
            <Bell className="h-4 w-4" />
          </Button>

          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-300 hover:text-white hover:bg-[#404040]">
            <Settings className="h-4 w-4" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 h-8 px-2 text-white hover:bg-[#404040] rounded"
              >
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-cyan-500 text-white text-xs">
                    {user?.name
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{user?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-red-600">
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
