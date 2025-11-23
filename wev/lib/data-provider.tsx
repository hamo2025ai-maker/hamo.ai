"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

// Types
export type User = {
  id: string
  name: string
  email: string
  phone: string
  password?: string // In real app, never store plain text
  role: "user" | "admin"
  joinedAt: string
}

export type Order = {
  id: string
  userId: string
  userName: string
  userEmail: string
  userPhone: string
  service: "Cybersecurity" | "Web Development" | "AI Automation"
  description: string
  status: "pending" | "in-progress" | "completed" | "rejected"
  createdAt: string
}

export type SiteConfig = {
  email: string
  instagram: string
  facebook: string
  whatsapp: string
  projectsCount: number
  clientsCount: number
  primaryColor: string
  phoneNumbers: string[]
}

type DataContextType = {
  // Config
  config: SiteConfig
  updateConfig: (newConfig: Partial<SiteConfig>) => void

  // Auth
  currentUser: User | null
  login: (phone: string, password?: string) => boolean
  signup: (user: Omit<User, "id" | "joinedAt" | "role">) => void
  logout: () => void

  // Orders
  orders: Order[]
  addOrder: (
    order: Omit<Order, "id" | "createdAt" | "status" | "userId" | "userName" | "userEmail" | "userPhone">,
  ) => void
  updateOrderStatus: (orderId: string, status: Order["status"]) => void

  // Admin Data
  users: User[]
}

const defaultConfig: SiteConfig = {
  email: "secure@hamo.ai",
  instagram: "https://instagram.com/hamo.ai",
  facebook: "https://facebook.com/hamo.ai",
  whatsapp: "https://wa.me/1234567890",
  projectsCount: 44,
  clientsCount: 112,
  primaryColor: "#10b981",
  phoneNumbers: ["0799691748"],
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: React.ReactNode }) {
  // State
  const [config, setConfig] = useState<SiteConfig>(defaultConfig)
  const [users, setUsers] = useState<User[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  // Load Data
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedConfig = localStorage.getItem("hamo-config")
      const savedUsers = localStorage.getItem("hamo-users")
      const savedOrders = localStorage.getItem("hamo-orders")
      const savedSession = localStorage.getItem("hamo-session")

      if (savedConfig) setConfig(JSON.parse(savedConfig))
      if (savedUsers) setUsers(JSON.parse(savedUsers))
      if (savedOrders) setOrders(JSON.parse(savedOrders))
      if (savedSession) setCurrentUser(JSON.parse(savedSession))

      setIsInitialized(true)
    }
  }, [])

  // Save Data
  useEffect(() => {
    if (!isInitialized) return
    localStorage.setItem("hamo-config", JSON.stringify(config))
    localStorage.setItem("hamo-users", JSON.stringify(users))
    localStorage.setItem("hamo-orders", JSON.stringify(orders))
    if (currentUser) {
      localStorage.setItem("hamo-session", JSON.stringify(currentUser))
    } else {
      localStorage.removeItem("hamo-session")
    }
  }, [config, users, orders, currentUser, isInitialized])

  // Actions
  const updateConfig = (newConfig: Partial<SiteConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }))
  }

  const login = (phone: string, password?: string) => {
    // Admin bypass
    if (password === "hala_moatsm2008/2010!@#") return true

    const user = users.find((u) => u.phone === phone)
    if (user) {
      setCurrentUser(user)
      return true
    }
    return false
  }

  const signup = (userData: Omit<User, "id" | "joinedAt" | "role">) => {
    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      role: "user",
      joinedAt: new Date().toISOString(),
    }
    setUsers((prev) => [...prev, newUser])
    setCurrentUser(newUser)
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const addOrder = (
    orderData: Omit<Order, "id" | "createdAt" | "status" | "userId" | "userName" | "userEmail" | "userPhone">,
  ) => {
    if (!currentUser) return

    const newOrder: Order = {
      ...orderData,
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      userPhone: currentUser.phone,
      status: "pending",
      createdAt: new Date().toISOString(),
    }
    setOrders((prev) => [newOrder, ...prev])
  }

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
  }

  return (
    <DataContext.Provider
      value={{
        config,
        updateConfig,
        currentUser,
        login,
        signup,
        logout,
        orders,
        addOrder,
        updateOrderStatus,
        users,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) throw new Error("useData must be used within DataProvider")
  return context
}
