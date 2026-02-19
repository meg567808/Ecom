import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"
import { api } from "../api/client"
import { useUi } from "../context/UiContext"
import "../styles/Checkout.css"

const Checkout: React.FC = () => {
  const { cart, refreshCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const { showToast } = useUi()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [orderId, setOrderId] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)

  if (!user) {
    navigate("/login")
    return null
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="page checkout-page">
        <div className="products-empty-state">
          <p className="products-empty-title">Your cart is empty</p>
          <p className="products-empty-subtitle">
            Add items to your cart before checking out.
          </p>
        </div>
      </div>
    )
  }

  const handlePlaceOrder = async () => {
    if (!user || !cart) return
    setLoading(true)
    setError(null)
    try {
      const res = await api.post<{
        status: boolean
        data: { _id: string; status: string }
      }>(
        `/users/${user.userId}/orders`,
        { cartId: cart._id },
        true
      )
      setOrderId(res.data._id)
      setStatus(res.data.status)
      await refreshCart()
      showToast("success", "Order placed successfully")
    } catch (err: any) {
      setError(err?.message || "Failed to create order")
      showToast("error", err?.message || "Failed to create order")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page checkout-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Checkout</h1>
          <p className="page-subtitle">
            This screen is wired to your `/users/:userId/orders` route and will
            empty the cart on success.
          </p>
        </div>
      </header>

      <div className="layout-two-column">
        <section className="card-panel">
          <h2 className="card-panel-title">Order summary</h2>
          <div className="mt-2 cart-items">
            {cart.items.map(item => (
              <div key={item.productId._id} className="cart-item">
                <div className="cart-item-main">
                  <span className="cart-item-title">
                    {item.productId.title}
                  </span>
                  <span className="cart-item-meta">
                    Qty: {item.quantity} · Line total: ₹
                    {(item.productId.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card-panel card-panel-subtle">
          <div className="cart-summary-row cart-summary-row-muted">
            <span>Items</span>
            <span>{cart.totalItems}</span>
          </div>
          <div className="cart-summary-row cart-summary-row-strong">
            <span>Total price</span>
            <span>₹{cart.totalPrice.toFixed(2)}</span>
          </div>

          {error && (
            <div className="alert alert-error mt-2">
              <span className="alert-dot" />
              <span>{error}</span>
            </div>
          )}

          {orderId && (
            <div className="alert alert-success mt-2">
              <span className="alert-dot" />
              <span>
                Order <strong>{orderId}</strong> created with status{" "}
                <strong>{status}</strong>.
              </span>
            </div>
          )}

          <button
            type="button"
            className="primary-button mt-3"
            disabled={loading}
            onClick={handlePlaceOrder}
          >
            {loading ? "Placing order…" : "Place order"}
          </button>
        </section>
      </div>
    </div>
  )
}

export default Checkout

