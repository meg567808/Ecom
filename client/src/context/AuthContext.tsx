import React, { createContext, useContext, useEffect, useState } from "react"
import { api } from "../api/client"

type AuthUser = {
  userId: string
  fname?: string
  lname?: string
  email?: string
  profileImage?: string
}

type LoginPayload = {
  email: string
  password: string
}

type RegisterPayload = {
  fname: string
  lname: string
  email: string
  phone: string
  password: string
  address: {
    shipping: {
      street: string
      city: string
      pincode: string
    }
    billing: {
      street: string
      city: string
      pincode: string
    }
  }
  profileImageFile?: File | null
}

type AuthContextType = {
  user: AuthUser | null
  token: string | null
  loading: boolean
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem("token")
    const storedUserId = localStorage.getItem("userId")

    if (storedToken && storedUserId) {
      setToken(storedToken)
      api
        .get<{ status: boolean; data: AuthUser }>(
          `/users/${storedUserId}/profile`,
          true
        )
        .then(res => {
          setUser({ ...res.data, userId: storedUserId })
        })
        .catch(() => {
          localStorage.removeItem("token")
          localStorage.removeItem("userId")
          setUser(null)
          setToken(null)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (payload: LoginPayload) => {
    const res = await api.post<{
      status: boolean
      data: { userId: string; token: string }
    }>("/login", payload)

    const { userId, token } = res.data
    localStorage.setItem("token", token)
    localStorage.setItem("userId", userId)

    setToken(token)

    const profile = await api.get<{ status: boolean; data: AuthUser }>(
      `/users/${userId}/profile`,
      true
    )

    setUser({ ...profile.data, userId })
  }

  const register = async (payload: RegisterPayload) => {
    const formData = new FormData()
    formData.append("fname", payload.fname)
    formData.append("lname", payload.lname)
    formData.append("email", payload.email)
    formData.append("phone", payload.phone)
    formData.append("password", payload.password)
    formData.append("address", JSON.stringify(payload.address))

    if (payload.profileImageFile) {
      formData.append("profileImage", payload.profileImageFile)
    }

    await api.post<{
      status: boolean
      data: AuthUser
    }>("/register", formData)
  }

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("userId")
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}

