import React from "react"
import { useUi } from "../context/UiContext"

const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useUi()

  if (toasts.length === 0) return null

  return (
    <div
      style={{
        position: "fixed",
        top: "1rem",
        right: "1rem",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        maxWidth: "320px"
      }}
    >
      {toasts.map(t => (
        <div
          key={t.id}
          className={`alert ${
            t.type === "success"
              ? "alert-success"
              : t.type === "error"
              ? "alert-error"
              : "alert-info"
          }`}
        >
          <span className="alert-dot" />
          <span>{t.message}</span>
          <button
            type="button"
            style={{
              marginLeft: "auto",
              background: "transparent",
              color: "inherit",
              fontSize: "0.8rem"
            }}
            onClick={() => dismissToast(t.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export default ToastContainer

