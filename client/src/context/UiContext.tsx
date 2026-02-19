import React, { createContext, useContext, useCallback, useState } from "react"

type ToastType = "success" | "error" | "info"

export type Toast = {
  id: number
  type: ToastType
  message: string
}

type UiContextType = {
  toasts: Toast[]
  showToast: (type: ToastType, message: string) => void
  dismissToast: (id: number) => void
}

const UiContext = createContext<UiContextType | undefined>(undefined)

let idCounter = 0

export const UiProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismissToast = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const showToast = useCallback(
    (type: ToastType, message: string) => {
      const id = ++idCounter
      setToasts(prev => [...prev, { id, type, message }])

      window.setTimeout(() => dismissToast(id), 3200)
    },
    [dismissToast]
  )

  return (
    <UiContext.Provider value={{ toasts, showToast, dismissToast }}>
      {children}
    </UiContext.Provider>
  )
}

export const useUi = () => {
  const ctx = useContext(UiContext)
  if (!ctx) throw new Error("useUi must be used within UiProvider")
  return ctx
}

