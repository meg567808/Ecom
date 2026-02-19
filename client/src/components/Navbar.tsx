import React from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"

const Navbar: React.FC = () => {
  const { user, logout } = useAuth()
  const { cart } = useCart()
  const navigate = useNavigate()

  const cartCount = cart?.totalItems ?? 0

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => navigate("/")}
        >
          <span className="navbar-brand-mark">
            <span>e</span>
          </span>
          <span>Ecommerce</span>
        </button>

        <nav className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `navbar-link ${isActive ? "navbar-link-active" : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `navbar-link ${isActive ? "navbar-link-active" : ""}`
            }
          >
            Cart
          </NavLink>
          {user && (
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `navbar-link ${isActive ? "navbar-link-active" : ""}`
              }
            >
              Profile
            </NavLink>
          )}
        </nav>

        <div className="navbar-right">
          <div className="navbar-pill">
            <span>Cart</span>
            <span className="navbar-cart-count">{cartCount}</span>
          </div>

          {user ? (
            <button
              type="button"
              className="navbar-auth-button"
              onClick={handleLogout}
            >
              <span className="navbar-auth-avatar" />
              <span>{user.fname || "Account"}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                className="navbar-auth-button navbar-auth-button-primary"
                onClick={() => navigate("/login")}
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar

