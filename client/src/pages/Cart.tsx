import React from "react"
import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"
import { API_BASE_URL } from "../api/client"
import "../styles/Cart.css"

const Cart: React.FC = () => {
  const { cart, loading, updateQuantity, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="cart-wrapper">
        <div className="cart-container">
          <div className="empty-state">
            <div className="empty-state-icon">🔐</div>
            <h2 className="empty-state-title">Sign In Required</h2>
            <p className="empty-state-text">
              Your cart is associated with your account. Please sign in to continue.
            </p>
            <button
              type="button"
              className="empty-state-button"
              onClick={() => navigate("/login")}
            >
              Sign In to Your Account
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="cart-wrapper">
        <div className="cart-container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading your cart…</p>
          </div>
        </div>
      </div>
    )
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart-wrapper">
        <div className="cart-container">
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h2 className="empty-state-title">Your Cart is Empty</h2>
            <p className="empty-state-text">
              Discover our amazing products and add your favorites to get started.
            </p>
            <button
              type="button"
              className="empty-state-button"
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleCheckout = () => {
    navigate("/checkout")
  }

  return (
    <div className="cart-wrapper">
      <div className="cart-container">
        {/* Header Section */}
        <div className="cart-header">
          <div className="cart-header-content">
            <h1 className="cart-title">Shopping Cart</h1>
            <p className="cart-subtitle">{cart.items.length} items in your cart</p>
          </div>
        </div>

        {/* Main Cart Content */}
        <div className="cart-content">
          {/* Items Section */}
          <div className="cart-items-section">
            <div className="cart-items-list">
              {cart.items.map((item, index) => (
                <div key={item.productId._id} className="cart-item-card">
                  <div className="cart-item-image-wrapper">
                    {item.productId.productImage && (
                      <img
                        src={`${API_BASE_URL}/${item.productId.productImage}`}
                        alt={item.productId.title}
                        className="cart-item-image"
                      />
                    )}
                  </div>

                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.productId.title}</h3>
                    <p className="cart-item-price">
                      ₹{item.productId.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="cart-item-controls">
                    <div className="quantity-control">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQuantity(item.productId._id, 1)}
                        title="Decrease quantity"
                      >
                        <span>−</span>
                      </button>
                      <input
                        type="text"
                        className="qty-input"
                        value={item.quantity}
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="cart-item-subtotal">
                    <span className="subtotal-label">Subtotal</span>
                    <span className="subtotal-value">
                      ₹{(item.productId.price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="cart-item-remove"
                    onClick={() => updateQuantity(item.productId._id, 0)}
                    title="Remove from cart"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Section */}
          <div className="cart-summary-section">
            <div className="summary-card">
              <h2 className="summary-title">Order Summary</h2>

              <div className="summary-content">
                <div className="summary-row">
                  <span className="summary-label">Subtotal</span>
                  <span className="summary-value">₹{cart.totalPrice.toFixed(2)}</span>
                </div>

                <div className="summary-divider"></div>

                <div className="summary-row-highlight">
                  <span className="summary-label-bold">Total</span>
                  <span className="summary-value-bold">₹{cart.totalPrice.toFixed(2)}</span>
                </div>

                <div className="summary-info">
                  <p>Free shipping on orders above ₹500</p>
                </div>
              </div>

              <button
                type="button"
                className="checkout-button"
                onClick={handleCheckout}
              >
                <span>Proceed to Checkout</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>

              <button
                type="button"
                className="continue-shopping-btn"
                onClick={() => navigate("/")}
              >
                Continue Shopping
              </button>

              <div className="summary-actions">
                <button
                  type="button"
                  className="clear-cart-link"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart

