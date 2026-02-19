import React from "react"
import { Link } from "react-router-dom"

const NotFound: React.FC = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>This page does not exist in the new frontend.</p>
      <p>
        Go back to the <Link to="/">storefront</Link>.
      </p>
    </div>
  )
}

export default NotFound

