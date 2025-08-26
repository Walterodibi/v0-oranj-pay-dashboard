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
    <header className="bg-[#303030] border-b border-[#404040] px-6 py-0 h-14 flex items-center">
      <div className="flex items-center justify-between w-full">
        {/* Left side - Logo and Search */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-gradient-to-r from-[#f97316] to-[#dc2626] rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">O</span>
            </div>
            <span className="text-white font-medium text-sm">OranjPay</span>
            <span className="text-[#9ca3af] text-xs bg-[#4b5563] px-2 py-1 rounded text-[10px] font-medium">
              Super Admin
            </span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#9ca3af]" />
            <Input
              type="search"
              placeholder="Search"
              className="pl-10 pr-20 w-96 h-8 bg-[#404040] border-[#525252] text-white text-sm placeholder-[#9ca3af] focus:bg-[#454545] focus:border-[#6b7280] rounded-md"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 text-[10px] text-[#9ca3af] bg-[#525252] rounded font-medium">CTRL</kbd>
              <kbd className="px-1.5 py-0.5 text-[10px] text-[#9ca3af] bg-[#525252] rounded font-medium">K</kbd>
            </div>
          </div>
        </div>

        {/* Right side - Notifications and User */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-[#d1d5db] hover:text-white hover:bg-[#404040] rounded-md"
          >
            <Bell className="h-4 w-4" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-[#d1d5db] hover:text-white hover:bg-[#404040] rounded-md"
          >
            <Settings className="h-4 w-4" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 h-8 px-3 text-white hover:bg-[#404040] rounded-md"
              >
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-[#06b6d4] text-white text-xs font-medium">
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
            <DropdownMenuContent align="end" className="w-56 bg-white border border-[#e5e7eb] shadow-lg rounded-lg">
              <DropdownMenuItem className="text-[#374151] hover:bg-[#f9fafb]">Profile</DropdownMenuItem>
              <DropdownMenuItem className="text-[#374151] hover:bg-[#f9fafb]">Settings</DropdownMenuItem>
              <DropdownMenuSeparator className="bg-[#e5e7eb]" />
              <DropdownMenuItem onClick={logout} className="text-[#dc2626] hover:bg-[#fef2f2]">
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
