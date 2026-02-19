import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { api, API_BASE_URL } from "../api/client"
import type { Product } from "../components/ProductCard"
import { useCart } from "../context/CartContext"

const ProductDetail: React.FC = () => {
  const { productId } = useParams<{ productId: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { addToCart, cart } = useCart()

  useEffect(() => {
    if (!productId) return
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await api.get<{ status: boolean; data: Product }>(
          `/products/${productId}`
        )
        setProduct(res.data)
      } catch (err: any) {
        setError(err?.message || "Failed to load product")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [productId])

  const inCart =
    !!product &&
    !!cart?.items.some(item => item.productId._id === product._id)

  const handleAddToCart = async () => {
    if (!product || inCart) return
    await addToCart(product._id, 1)
  }

  if (loading) {
    return (
      <div className="page">
        <p className="muted">Loading product details…</p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="page">
        <p className="muted">{error || "Product not found"}</p>
      </div>
    )
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">{product.title}</h1>
          <p className="page-subtitle">{product.description}</p>
        </div>
        <div className="badge-soft">
          {product.currencyFormat || "₹"}
          {product.price.toFixed(2)}
        </div>
      </header>

      <div className="layout-two-column">
        <div className="card-panel">
          <div className="product-image-shell">
            <img
              src={
                product.productImage
                  ? product.productImage.startsWith("http")
                    ? product.productImage
                    : `${API_BASE_URL}${product.productImage}`
                  : "https://via.placeholder.com/600x400?text=Product"
              }
              alt={product.title}
              className="product-image"
            />
          </div>
        </div>

        <div className="card-panel card-panel-subtle">
          <div className="card-panel-header">
            <div>
              <h2 className="card-panel-title">Purchase details</h2>
              <p className="card-panel-subtitle">
                Add this item to your cart and complete checkout using the
                existing cart and order APIs.
              </p>
            </div>
          </div>

          <div className="mt-2 flex flex-col gap-2">
            {product.availableSizes && product.availableSizes.length > 0 && (
              <div className="badge-muted">
                Available sizes: {product.availableSizes.join(", ")}
              </div>
            )}

            {product.isFreeShipping && (
              <div className="badge-soft">Free shipping on this item</div>
            )}

            <div className="cart-summary-row cart-summary-row-strong mt-3">
              <span>Total</span>
              <span>
                {product.currencyFormat || "₹"}
                {product.price.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              className="primary-button mt-3"
              onClick={handleAddToCart}
              disabled={inCart}
            >
              {inCart ? "Already in cart" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

