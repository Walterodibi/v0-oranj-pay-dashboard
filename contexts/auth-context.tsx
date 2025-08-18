"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  email: string
  name: string
  role: "superadmin" | "admin" | "cashier"
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: "superadmin" | "admin" | "cashier") => Promise<void>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("oranjpay_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string, role: "superadmin" | "admin" | "cashier") => {
    // Mock authentication - in real app, this would call an API
    const mockUsers = {
      "admin@oranjpay.com": { id: "1", name: "Super Admin", role: "superadmin" as const },
      "manager@oranjpay.com": { id: "2", name: "Store Manager", role: "admin" as const },
      "cashier@oranjpay.com": { id: "3", name: "Cashier User", role: "cashier" as const },
    }

    const mockUser = mockUsers[email as keyof typeof mockUsers]

    if (
      mockUser &&
      (password === "admin123" || password === "manager123" || password === "cashier123") &&
      mockUser.role === role
    ) {
      const userData = {
        ...mockUser,
        email,
      }
      setUser(userData)
      localStorage.setItem("oranjpay_user", JSON.stringify(userData))
    } else {
      throw new Error("Invalid credentials")
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("oranjpay_user")
  }

  return <AuthContext.Provider value={{ user, login, logout, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
