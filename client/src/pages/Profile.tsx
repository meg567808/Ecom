import React, { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"
import { api, API_BASE_URL } from "../api/client"
import { useUi } from "../context/UiContext"
import "../styles/Profile.css"

type Order = {
  _id: string
  status: "pending" | "completed" | "cancelled"
  totalItems: number
  totalPrice: number
  totalQuantity: number
}

const Profile: React.FC = () => {
  const { user } = useAuth()
  const { showToast } = useUi()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading] = useState(false)

  // The backend does not expose a list-orders endpoint,
  // so this panel focuses on user profile details.
  useEffect(() => {
    setOrders([])
  }, [])

  if (!user) {
    return (
      <div className="page profile-page">
        <p className="muted">Please sign in to view your profile.</p>
      </div>
    )
  }

  const handleUpdateName = async () => {
    const fname = prompt("Update first name", user.fname || "")
    if (!fname) return
    await api.put(
      `/users/${user.userId}/profile`,
      { fname },
      true
    )
    showToast("success", "Name updated successfully")
    window.location.reload()
  }

  return (
    <div className="page profile-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">
            This view reads user data from `/users/:userId/profile` and lets you
            send basic updates back to your backend.
          </p>
        </div>
      </header>

      <div className="profile-grid">
        <section className="card-panel">
          <div className="profile-avatar-shell">
            <img
              src={
                user.profileImage
                  ? user.profileImage.startsWith("http")
                    ? user.profileImage
                    : `${API_BASE_URL}${user.profileImage}`
                  : "https://via.placeholder.com/160?text=Profile"
              }
              alt={user.fname || "User avatar"}
            />
          </div>
          <div className="profile-meta">
            <div className="profile-meta-primary">
              {user.fname} {user.lname}
            </div>
            <div className="profile-meta-secondary">{user.email}</div>
          </div>
          <div className="profile-tags">
            <span className="pill">User ID: {user.userId}</span>
          </div>
          <button
            type="button"
            className="secondary-button mt-3"
            onClick={handleUpdateName}
          >
            Quick edit name
          </button>
        </section>

        <section className="card-panel card-panel-subtle">
          <div className="card-panel-header">
            <div>
              <h2 className="card-panel-title">Recent orders</h2>
              <p className="card-panel-subtitle">
                You can extend your backend with a list-orders endpoint and
                render it here.
              </p>
            </div>
          </div>
          {loading && <p className="muted">Loading orders…</p>}
          {!loading && orders.length === 0 && (
            <p className="muted text-sm">
              No orders loaded. The current backend only exposes create and
              update endpoints.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}

export default Profile

