import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useUi } from "../context/UiContext"
import "../styles/Auth.css"

const Register: React.FC = () => {
  const { register } = useAuth()
  const { showToast } = useUi()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    password: "",
    shippingStreet: "",
    shippingCity: "",
    shippingPincode: "",
    billingStreet: "",
    billingCity: "",
    billingPincode: ""
  })
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)
    try {
      await register({
        fname: form.fname,
        lname: form.lname,
        email: form.email,
        phone: form.phone,
        password: form.password,
        address: {
          shipping: {
            street: form.shippingStreet,
            city: form.shippingCity,
            pincode: form.shippingPincode
          },
          billing: {
            street: form.billingStreet,
            city: form.billingCity,
            pincode: form.billingPincode
          }
        },
        profileImageFile
      })
      setSuccess("Account created successfully. You can now sign in.")
      showToast("success", "Account created successfully")
      navigate("/login")
    } catch (err: any) {
      setError(err?.message || "Registration failed")
      showToast("error", err?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page auth-page">
      <div className="auth-grid">
        <section className="auth-hero">
          <div className="auth-hero-header">
            <h1 className="auth-hero-title">Create an account</h1>
            <p className="auth-hero-subtitle">
              The form below maps directly to your `/register` backend route,
              including nested address fields and profile image upload.
            </p>
          </div>
          <div className="auth-badges">
            <span className="auth-badge">Profile image upload</span>
            <span className="auth-badge">Address JSON payload</span>
            <span className="auth-badge">Password hashing with bcrypt</span>
          </div>
        </section>

        <section className="card-panel">
          <div className="card-panel-header">
            <div>
              <h2 className="card-panel-title">Sign up</h2>
              <p className="card-panel-subtitle">
                All fields are required by your existing validation logic.
              </p>
            </div>
          </div>

          {error && (
            <div className="alert alert-error mt-2">
              <span className="alert-dot" />
              <span>{error}</span>
            </div>
          )}
          {success && !error && (
            <div className="alert alert-success mt-2">
              <span className="alert-dot" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-3">
            <div className="field-row">
              <label className="field">
                <span>First name</span>
                <input
                  className="field-input"
                  name="fname"
                  value={form.fname}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field">
                <span>Last name</span>
                <input
                  className="field-input"
                  name="lname"
                  value={form.lname}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <label className="field">
              <span>Email</span>
              <input
                className="field-input"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <div className="field-row">
              <label className="field">
                <span>Phone</span>
                <input
                  className="field-input"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field">
                <span>Password</span>
                <input
                  className="field-input"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <div className="field-row">
              <label className="field">
                <span>Shipping street</span>
                <input
                  className="field-input"
                  name="shippingStreet"
                  value={form.shippingStreet}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field">
                <span>Shipping city</span>
                <input
                  className="field-input"
                  name="shippingCity"
                  value={form.shippingCity}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field">
                <span>Shipping pincode</span>
                <input
                  className="field-input"
                  name="shippingPincode"
                  value={form.shippingPincode}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <div className="field-row">
              <label className="field">
                <span>Billing street</span>
                <input
                  className="field-input"
                  name="billingStreet"
                  value={form.billingStreet}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field">
                <span>Billing city</span>
                <input
                  className="field-input"
                  name="billingCity"
                  value={form.billingCity}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field">
                <span>Billing pincode</span>
                <input
                  className="field-input"
                  name="billingPincode"
                  value={form.billingPincode}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <label className="field">
              <span>Profile image</span>
              <input
                className="field-input"
                type="file"
                accept="image/*"
                onChange={e => {
                  const file = e.target.files?.[0] ?? null
                  setProfileImageFile(file)
                }}
                required
              />
            </label>

            <button
              type="submit"
              className="primary-button mt-2"
              disabled={loading}
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <div className="auth-form-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Register

