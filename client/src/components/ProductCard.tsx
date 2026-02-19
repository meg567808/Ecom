import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { API_BASE_URL } from "../api/client"

export type Product = {
  _id: string
  title: string
  description: string
  price: number
  currencyFormat?: string
  productImage?: string
  availableSizes?: string[]
  isFreeShipping?: boolean
}

type Props = {
  product: Product
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const navigate = useNavigate()
  const { addToCart, cart } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  const inCart = cart?.items.some(
    item => item.productId._id === product._id
  )

  const handleAddToCart = async () => {
    if (inCart) return
    try {
      await addToCart(product._id, 1)
      setJustAdded(true)
      window.setTimeout(() => setJustAdded(false), 1200)
    } catch {
      // errors are handled by CartContext toasts
    }
  }

  const handleView = () => {
    navigate(`/products/${product._id}`)
  }

  return (
    <article className="product-card">
      <div className="product-image-shell">
        {product.isFreeShipping && (
          <span className="product-chip">Free shipping</span>
        )}
        <img
          src={
            product.productImage
              ? product.productImage.startsWith("http")
                ? product.productImage
                : `${API_BASE_URL}${product.productImage}`
              : "https://via.placeholder.com/400x300?text=Product"
          }
          alt={product.title}
          className="product-image"
        />
      </div>
      <div className="product-body">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <span className="product-price">
            {product.currencyFormat || "₹"}
            {product.price.toFixed(2)}
          </span>
          {product.availableSizes && product.availableSizes.length > 0 && (
            <span className="product-size">
              Sizes: {product.availableSizes.join(", ")}
            </span>
          )}
        </div>
      </div>
      <div className="product-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={handleAddToCart}
          disabled={!!inCart}
        >
          {inCart ? "In cart" : justAdded ? "Added!" : "Add to cart"}
        </button>
        <button
          type="button"
          className="secondary-button secondary-button-ghost"
          onClick={handleView}
        >
          View details
        </button>
      </div>
    </article>
  )
}

export default ProductCard

