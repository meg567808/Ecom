const cartModel = require('../models/cartModel')
const userModel = require('../models/userModel')
const productModel = require('../models/productModel')
const mongoose = require('mongoose')

/* ============================================================= */
/* CREATE CART OR ADD PRODUCT                                    */
/* ============================================================= */

const createCart = async function (req, res) {
  try {
    const userId = req.params.userId
    const { productId, quantity = 1 } = req.body

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).send({ status: false, message: "Invalid userId" })

    if (!mongoose.Types.ObjectId.isValid(productId))
      return res.status(400).send({ status: false, message: "Invalid productId" })

    if (quantity <= 0)
      return res.status(400).send({ status: false, message: "Quantity must be greater than 0" })

    const user = await userModel.findById(userId)
    if (!user)
      return res.status(404).send({ status: false, message: "User not found" })

    const product = await productModel.findOne({ _id: productId, isDeleted: false })
    if (!product)
      return res.status(404).send({ status: false, message: "Product not found" })

    let cart = await cartModel.findOne({ userId })

    /* If cart does not exist */
    if (!cart) {
      const newCart = await cartModel.create({
        userId,
        items: [{ productId, quantity }],
        totalPrice: product.price * quantity,
        totalItems: 1
      })

      return res.status(201).send({ status: true, data: newCart })
    }

    /* If cart exists */
    const productIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    )

    if (productIndex > -1) {
      cart.items[productIndex].quantity += quantity
    } else {
      cart.items.push({ productId, quantity })
      cart.totalItems += 1
    }

    cart.totalPrice += product.price * quantity

    await cart.save()

    return res.status(200).send({ status: true, data: cart })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}

/* ============================================================= */
/* UPDATE CART (Remove / Decrease Product)                       */
/* ============================================================= */

const updateCart = async function (req, res) {
  try {
    const userId = req.params.userId
    const { productId, removeProduct } = req.body

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).send({ status: false, message: "Invalid userId" })

    if (!mongoose.Types.ObjectId.isValid(productId))
      return res.status(400).send({ status: false, message: "Invalid productId" })

    if (!(removeProduct === 0 || removeProduct === 1))
      return res.status(400).send({ status: false, message: "removeProduct must be 0 or 1" })

    const cart = await cartModel.findOne({ userId })
    if (!cart)
      return res.status(404).send({ status: false, message: "Cart not found" })

    const product = await productModel.findById(productId)
    if (!product)
      return res.status(404).send({ status: false, message: "Product not found" })

    const productIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    )

    if (productIndex === -1)
      return res.status(404).send({ status: false, message: "Product not in cart" })

    if (removeProduct === 0 || cart.items[productIndex].quantity === 1) {
      cart.totalPrice -= cart.items[productIndex].quantity * product.price
      cart.items.splice(productIndex, 1)
      cart.totalItems -= 1
    } else {
      cart.items[productIndex].quantity -= 1
      cart.totalPrice -= product.price
    }

    await cart.save()

    return res.status(200).send({ status: true, data: cart })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}

/* ============================================================= */
/* GET CART                                                       */
/* ============================================================= */

const getCartDetails = async function (req, res) {
  try {
    const userId = req.params.userId

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).send({ status: false, message: "Invalid userId" })

    const cart = await cartModel
      .findOne({ userId })
      .populate("items.productId", "title price productImage")

    if (!cart)
      return res.status(404).send({ status: false, message: "Cart not found" })

    return res.status(200).send({ status: true, data: cart })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}

/* ============================================================= */
/* EMPTY CART                                                     */
/* ============================================================= */

const cartDeletion = async function (req, res) {
  try {
    const userId = req.params.userId

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).send({ status: false, message: "Invalid userId" })

    const cart = await cartModel.findOne({ userId })
    if (!cart)
      return res.status(404).send({ status: false, message: "Cart not found" })

    cart.items = []
    cart.totalPrice = 0
    cart.totalItems = 0

    await cart.save()

    return res.status(200).send({
      status: true,
      message: "Cart emptied successfully",
      data: cart
    })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}

module.exports = {
  createCart,
  updateCart,
  getCartDetails,
  cartDeletion
}
