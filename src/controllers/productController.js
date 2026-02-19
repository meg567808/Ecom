const mongoose = require('mongoose')
const productModel = require('../models/productModel')

/* ============================================================= */
/* CREATE PRODUCT                                                */
/* ============================================================= */

const createProduct = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      currencyId = "INR",
      currencyFormat = "₹",
      isFreeShipping = false,
      style,
      availableSizes,
      installments
    } = req.body

    if (!title || !description || !price)
      return res.status(400).send({
        status: false,
        message: "Title, description and price are required"
      })

    if (isNaN(price) || price <= 0)
      return res.status(400).send({
        status: false,
        message: "Price must be a valid number"
      })

    const existingProduct = await productModel.findOne({ title })
    if (existingProduct)
      return res.status(400).send({
        status: false,
        message: "Product title already exists"
      })

    /* LOCAL IMAGE UPLOAD */
    let productImage = ""

    if (req.files && req.files.length > 0) {
      productImage = "/uploads/" + req.files[0].filename
    } else {
      return res.status(400).send({
        status: false,
        message: "Product image is required"
      })
    }

    const newProduct = await productModel.create({
      title,
      description,
      price,
      currencyId,
      currencyFormat,
      isFreeShipping,
      productImage,
      style,
      availableSizes,
      installments
    })

    return res.status(201).send({
      status: true,
      message: "Product created successfully",
      data: newProduct
    })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}


/* ============================================================= */
/* GET PRODUCTS (WITH FILTERS)                                   */
/* ============================================================= */

const getProduct = async (req, res) => {
  try {
    const {
      size,
      name,
      priceGreaterThan,
      priceLessThan,
      priceSort
    } = req.query

    const filter = { isDeleted: false }

    if (size) filter.availableSizes = size

    if (name) filter.title = { $regex: name, $options: "i" }

    if (priceGreaterThan || priceLessThan) {
      filter.price = {}
      if (priceGreaterThan) filter.price.$gt = Number(priceGreaterThan)
      if (priceLessThan) filter.price.$lt = Number(priceLessThan)
    }

    let query = productModel.find(filter)

    if (priceSort == 1 || priceSort == -1) {
      query = query.sort({ price: Number(priceSort) })
    }

    const products = await query

    if (products.length === 0)
      return res.status(404).send({
        status: false,
        message: "No products found"
      })

    return res.status(200).send({
      status: true,
      data: products
    })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}


/* ============================================================= */
/* GET PRODUCT BY ID                                             */
/* ============================================================= */

const getProductsById = async (req, res) => {
  try {
    const productId = req.params.productId

    if (!mongoose.Types.ObjectId.isValid(productId))
      return res.status(400).send({
        status: false,
        message: "Invalid productId"
      })

    const product = await productModel.findOne({
      _id: productId,
      isDeleted: false
    })

    if (!product)
      return res.status(404).send({
        status: false,
        message: "Product not found"
      })

    return res.status(200).send({
      status: true,
      data: product
    })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}


/* ============================================================= */
/* UPDATE PRODUCT                                                */
/* ============================================================= */

const updateProduct = async (req, res) => {
  try {
    const productId = req.params.productId

    if (!mongoose.Types.ObjectId.isValid(productId))
      return res.status(400).send({
        status: false,
        message: "Invalid productId"
      })

    const product = await productModel.findById(productId)

    if (!product || product.isDeleted)
      return res.status(404).send({
        status: false,
        message: "Product not found"
      })

    const updateData = { ...req.body }

    if (updateData.price && (isNaN(updateData.price) || updateData.price <= 0))
      return res.status(400).send({
        status: false,
        message: "Invalid price"
      })

    /* Handle image update */
    if (req.files && req.files.length > 0) {
      updateData.productImage = "/uploads/" + req.files[0].filename
    }

    const updatedProduct = await productModel.findByIdAndUpdate(
      productId,
      updateData,
      { new: true }
    )

    return res.status(200).send({
      status: true,
      message: "Product updated successfully",
      data: updatedProduct
    })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}


/* ============================================================= */
/* DELETE PRODUCT (SOFT DELETE)                                  */
/* ============================================================= */

const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.productId

    if (!mongoose.Types.ObjectId.isValid(productId))
      return res.status(400).send({
        status: false,
        message: "Invalid productId"
      })

    const product = await productModel.findById(productId)

    if (!product || product.isDeleted)
      return res.status(404).send({
        status: false,
        message: "Product not found"
      })

    product.isDeleted = true
    await product.save()

    return res.status(200).send({
      status: true,
      message: "Product deleted successfully"
    })

  } catch (error) {
    return res.status(500).send({ status: false, message: error.message })
  }
}

module.exports = {
  createProduct,
  getProduct,
  getProductsById,
  updateProduct,
  deleteProduct
}
