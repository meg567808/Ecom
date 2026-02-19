const express = require("express")
const router = express.Router()

const userController = require("../controllers/userController")
const productController = require("../controllers/productController")
const cartController = require("../controllers/cartController")
const orderController = require("../controllers/orderController")
const middleware = require("../middleware/auth")

/* ============================================================= */
/* USER ROUTES                                                   */
/* ============================================================= */

router.post("/register", userController.createUser)
router.post("/login", userController.userLogin)

router.get(
  "/users/:userId/profile",
  middleware.authentication,
  userController.getUser
)

router.put(
  "/users/:userId/profile",
  middleware.authentication,
  middleware.authorisation,
  userController.updateUser
)

/* ============================================================= */
/* PRODUCT ROUTES                                                */
/* ============================================================= */

router.post(
  "/products",
  middleware.authentication,     // optional: remove if public
  productController.createProduct
)

router.get("/products", productController.getProduct)

router.get(
  "/products/:productId",
  productController.getProductsById
)

router.put(
  "/products/:productId",
  middleware.authentication,
  productController.updateProduct
)

router.delete(
  "/products/:productId",
  middleware.authentication,
  productController.deleteProduct
)

/* ============================================================= */
/* CART ROUTES                                                   */
/* ============================================================= */

router.post(
  "/users/:userId/cart",
  middleware.authentication,
  cartController.createCart
)

router.put(
  "/users/:userId/cart",
  middleware.authentication,
  cartController.updateCart
)

router.get(
  "/users/:userId/cart",
  middleware.authentication,
  cartController.getCartDetails
)

router.delete(
  "/users/:userId/cart",
  middleware.authentication,
  cartController.cartDeletion
)

/* ============================================================= */
/* ORDER ROUTES                                                  */
/* ============================================================= */

router.post(
  "/users/:userId/orders",
  middleware.authentication,
  middleware.authorisation,
  orderController.createOrder
)

router.put(
  "/users/:userId/orders",
  middleware.authentication,
  middleware.authorisation,
  orderController.updateOrder
)

/* ============================================================= */
/* INVALID ROUTE HANDLER                                         */
/* ============================================================= */

router.use((req, res) => {
  res.status(404).send({
    status: false,
    message: "Route not found"
  })
})

module.exports = router
