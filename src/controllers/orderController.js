const mongoose = require("mongoose")
const cartModel = require("../models/cartModel")
const orderModel = require("../models/orderModel")
const userModel = require("../models/userModel")

/* ============================================================= */
/* CREATE ORDER                                                  */
/* ============================================================= */

const createOrder = async function (req, res) {
  try {
    const userId = req.params.userId
    const { cartId } = req.body

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).send({ status: false, message: "Invalid userId" })

    if (!mongoose.Types.ObjectId.isValid(cartId))
      return res.status(400).send({ status: false, message: "Invalid cartId" })

    const user = await userModel.findById(userId)
    if (!user)
      return res.status(404).send({ status: false, message: "User not found" })

    const cart = await cartModel.findById(cartId)
    if (!cart)
      return res.status(404).send({ status: false, message: "Cart not found" })

    if (cart.userId.toString() !== userId)
      return res.status(403).send({ status: false, message: "Cart does not belong to user" })

    if (cart.items.length === 0)
      return res.status(400).send({ status: false, message: "Cart is empty" })

    let totalQuantity = 0
    cart.items.forEach(item => {
      totalQuantity += item.quantity
    })

    const orderData = {
      userId,
      items: cart.items,
      totalPrice: cart.totalPrice,
      totalItems: cart.totalItems,
      totalQuantity,
      cancellable: true,
      status: "pending"
    }

    const newOrder = await orderModel.create(orderData)

    /* Empty cart after order */
    cart.items = []
    cart.totalPrice = 0
    cart.totalItems = 0
    await cart.save()

    return res.status(201).send({
      status: true,
      message: "Order created successfully",
      data: newOrder
    })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}


/* ============================================================= */
/* UPDATE ORDER STATUS                                           */
/* ============================================================= */

const updateOrder = async function (req, res) {
  try {
    const userId = req.params.userId
    const { orderId, status } = req.body

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).send({ status: false, message: "Invalid userId" })

    if (!mongoose.Types.ObjectId.isValid(orderId))
      return res.status(400).send({ status: false, message: "Invalid orderId" })

    if (!["pending", "completed", "cancelled"].includes(status))
      return res.status(400).send({
        status: false,
        message: "Status must be pending, completed, or cancelled"
      })

    const order = await orderModel.findById(orderId)

    if (!order)
      return res.status(404).send({ status: false, message: "Order not found" })

    if (order.userId.toString() !== userId)
      return res.status(403).send({ status: false, message: "Order does not belong to user" })

    /* If already completed */
    if (order.status === "completed")
      return res.status(400).send({
        status: false,
        message: "Completed order cannot be modified"
      })

    /* If already cancelled */
    if (order.status === "cancelled")
      return res.status(400).send({
        status: false,
        message: "Cancelled order cannot be modified"
      })

    /* If not cancellable */
    if (!order.cancellable && status === "cancelled")
      return res.status(400).send({
        status: false,
        message: "Order is not cancellable"
      })

    order.status = status
    await order.save()

    return res.status(200).send({
      status: true,
      message: "Order updated successfully",
      data: order
    })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}

module.exports = { createOrder, updateOrder }
