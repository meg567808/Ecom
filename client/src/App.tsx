import React from "react"
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import ToastContainer from "./components/Toast"
import Home from "./pages/Home"
import ProductDetail from "./pages/ProductDetail"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import Profile from "./pages/Profile"
import NotFound from "./pages/NotFound"
import { AuthProvider } from "./context/AuthContext"
import { CartProvider } from "./context/CartContext"
import ProtectedRoute from "./components/ProtectedRoute"
import { UiProvider } from "./context/UiContext"

const App: React.FC = () => {
  return (
    <UiProvider>
      <div className="app-root">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="main-shell">
              <div className="main-content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products/:productId" element={<ProductDetail />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route
                    path="/cart"
                    element={
                      <ProtectedRoute>
                        <Cart />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/checkout"
                    element={
                      <ProtectedRoute>
                        <Checkout />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
            </main>
            <ToastContainer />
          </CartProvider>
        </AuthProvider>
      </div>
    </UiProvider>
  )
}

export default App

