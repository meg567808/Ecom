import React, { useEffect, useState } from "react"
import { api } from "../api/client"
import ProductCard, { type Product } from "../components/ProductCard"
import "../styles/Home.css"

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState("")
  const [size, setSize] = useState("")
  const [priceMin, setPriceMin] = useState("")
  const [priceMax, setPriceMax] = useState("")
  const [priceSort, setPriceSort] = useState<"" | "1" | "-1">("")

  useEffect(() => {
    fetchProducts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (search) params.append("name", search)
      if (size) params.append("size", size)
      if (priceMin) params.append("priceGreaterThan", priceMin)
      if (priceMax) params.append("priceLessThan", priceMax)
      if (priceSort) params.append("priceSort", priceSort)

      const res = await api.get<{ status: boolean; data: Product[] }>(
        `/products?${params.toString()}`
      )
      setProducts(res.data)
    } catch (err: any) {
      setError(err?.message || "Failed to load products")
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page home-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">E‑Shop Studio</h1>
          <p className="page-subtitle">
            A modern MERN storefront powered by your Node + Mongo backend.
            Browse curated products, fine‑tune filters, and check out in a few clicks.
          </p>
        </div>
        <div className="badge-soft">
          Live data · Secure JWT auth · Cart &amp; orders
        </div>
      </header>

      <section className="filters-bar">
        <div className="filters-group">
          <label className="field">
            <span>Search</span>
            <input
              className="field-input"
              placeholder="Search by name…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Size</span>
            <select
              className="field-select"
              value={size}
              onChange={e => setSize(e.target.value)}
            >
              <option value="">All</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
          </label>
        </div>

        <div className="filters-group">
          <label className="field">
            <span>Min price</span>
            <input
              className="field-input"
              type="number"
              value={priceMin}
              onChange={e => setPriceMin(e.target.value)}
              placeholder="0"
            />
          </label>
          <label className="field">
            <span>Max price</span>
            <input
              className="field-input"
              type="number"
              value={priceMax}
              onChange={e => setPriceMax(e.target.value)}
              placeholder="9999"
            />
          </label>
          <label className="field">
            <span>Sort</span>
            <select
              className="field-select"
              value={priceSort}
              onChange={e => setPriceSort(e.target.value as "" | "1" | "-1")}
            >
              <option value="">Default</option>
              <option value="1">Price: Low → High</option>
              <option value="-1">Price: High → Low</option>
            </select>
          </label>
        </div>

        <div className="filters-group">
          <button type="button" className="primary-button" onClick={fetchProducts}>
            Apply filters
          </button>
          <button
            type="button"
            className="primary-button primary-button-outline"
            onClick={() => {
              setSearch("")
              setSize("")
              setPriceMin("")
              setPriceMax("")
              setPriceSort("")
              fetchProducts()
            }}
          >
            Clear
          </button>
        </div>
      </section>

      {loading && (
        <div className="products-empty-state">
          <p className="products-empty-title">Loading products…</p>
          <p className="products-empty-subtitle">
            We&apos;re talking to your backend API.
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="products-empty-state">
          <p className="products-empty-title">Something went wrong</p>
          <p className="products-empty-subtitle">{error}</p>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="products-empty-state">
          <p className="products-empty-title">No products found</p>
          <p className="products-empty-subtitle">
            Try adjusting your filters or add products through the backend.
          </p>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <section className="products-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </section>
      )}
    </div>
  )
}

export default Home

