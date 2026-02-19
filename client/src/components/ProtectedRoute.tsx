import React from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

type Props = {
  children: React.ReactElement
}

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="page">
        <p className="muted">Checking your session…</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute

