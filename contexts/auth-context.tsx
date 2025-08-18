"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  email: string
  name: string
  role: "admin" | "cashier" | "superadmin"
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo users
const demoUsers: User[] = [
  {
    id: "1",
    email: "admin@oranjpay.com",
    name: "Admin User",
    role: "admin",
  },
  {
    id: "2",
    email: "cashier@oranjpay.com",
    name: "Cashier User",
    role: "cashier",
  },
  {
    id: "3",
    email: "superadmin@oranjpay.com",
    name: "Super Admin",
    role: "superadmin",
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("oranjpay_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo authentication
    const demoUser = demoUsers.find((u) => u.email === email)

    if (
      demoUser &&
      ((email === "admin@oranjpay.com" && password === "admin123") ||
        (email === "cashier@oranjpay.com" && password === "cashier123") ||
        (email === "superadmin@oranjpay.com" && password === "superadmin123"))
    ) {
      setUser(demoUser)
      localStorage.setItem("oranjpay_user", JSON.stringify(demoUser))

      // Redirect based on role
      switch (demoUser.role) {
        case "admin":
          router.push("/admin/dashboard")
          break
        case "cashier":
          router.push("/cashier")
          break
        case "superadmin":
          router.push("/superadmin")
          break
      }

      return true
    }

    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("oranjpay_user")
    router.push("/login")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
