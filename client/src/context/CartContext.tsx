import React, { createContext, useContext, useEffect, useState } from "react"
import { api } from "../api/client"
import { useAuth } from "./AuthContext"
import { useUi } from "./UiContext"

export type CartItemProduct = {
  _id: string
  title: string
  price: number
  productImage?: string
}

export type CartItem = {
  productId: CartItemProduct
  quantity: number
}

export type Cart = {
  _id: string
  userId: string
  items: CartItem[]
  totalItems: number
  totalPrice: number
}

type CartContextType = {
  cart: Cart | null
  loading: boolean
  refreshCart: () => Promise<void>
  addToCart: (productId: string, quantity?: number) => Promise<void>
  updateQuantity: (productId: string, removeProduct: 0 | 1) => Promise<void>
  clearCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const { user, token } = useAuth()
  const { showToast } = useUi()
  const [cart, setCart] = useState<Cart | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user && token) {
      refreshCart()
    } else {
      setCart(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.userId, token])

  const refreshCart = async () => {
    if (!user) return
    setLoading(true)
    try {
      const res = await api.get<{ status: boolean; data: Cart }>(
        `/users/${user.userId}/cart`,
        true
      )
      setCart(res.data)
    } catch {
      setCart(null)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (productId: string, quantity: number = 1) => {
    if (!user) {
      showToast("info", "Please sign in to add items to your cart")
      return
    }

    if (cart?.items.some(item => item.productId._id === productId)) {
      showToast("info", "This item is already in your cart")
      return
    }
    try {
      await api.post<Cart>(
        `/users/${user.userId}/cart`,
        { productId, quantity },
        true
      )
      await refreshCart()
      showToast("success", "Item added to cart")
    } catch (err: any) {
      showToast("error", err?.message || "Could not add item to cart")
      throw err
    }
  }

  const updateQuantity = async (productId: string, removeProduct: 0 | 1) => {
    if (!user) {
      showToast("info", "Please sign in to update your cart")
      return
    }
    try {
      await api.put<Cart>(
        `/users/${user.userId}/cart`,
        { productId, removeProduct },
        true
      )
      await refreshCart()
      showToast("success", "Cart updated")
    } catch (err: any) {
      showToast("error", err?.message || "Could not update cart")
      throw err
    }
  }

  const clearCart = async () => {
    if (!user) {
      showToast("info", "Please sign in to manage your cart")
      return
    }
    try {
      await api.delete<{ status: boolean; data: Cart }>(
        `/users/${user.userId}/cart`,
        true
      )
      await refreshCart()
      showToast("success", "Cart emptied")
    } catch (err: any) {
      showToast("error", err?.message || "Could not empty cart")
      throw err
    }
  }

  return (
    <CartContext.Provider
      value={{ cart, loading, refreshCart, addToCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}

