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
    <header className="bg-[#1a1a1a] border-b border-[#404040] px-6 py-0 h-14 flex items-center fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between w-full">
        {/* Left side - Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            <img src="/images/OranjPay-White.png" alt="OranjPay" className="h-6 w-auto" />
            <span className="bg-white text-black px-2 py-1 rounded text-xs font-medium">Super Admin</span>
          </div>
        </div>

        {/* Center - Search Bar */}
        <div className="flex-1 flex justify-center px-8">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#9ca3af]" />
            <Input
              type="search"
              placeholder="Search"
              className="pl-10 pr-20 w-full h-8 bg-[#404040] border-[#525252] text-white text-sm placeholder-[#9ca3af] focus:bg-[#454545] focus:border-[#6b7280] rounded-md"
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
