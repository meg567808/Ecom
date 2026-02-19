const mongoose = require("mongoose")
const userModel = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

/* ============================================================= */
/* CREATE USER                                                   */
/* ============================================================= */

const createUser = async (req, res) => {
  try {
    const {
      fname,
      lname,
      email,
      phone,
      password,
      address
    } = req.body

    /* Parse address if coming from form-data */
    let parsedAddress = address
    if (typeof address === "string") {
      parsedAddress = JSON.parse(address)
    }

    if (!fname || !lname || !email || !phone || !password || !parsedAddress)
      return res.status(400).send({
        status: false,
        message: "All fields are required"
      })

    const existingUser = await userModel.findOne({
      $or: [{ email }, { phone }]
    })

    if (existingUser)
      return res.status(400).send({
        status: false,
        message: "Email or phone already exists"
      })

    const hashedPassword = await bcrypt.hash(password, 10)

    let profileImage = ""

    /* LOCAL IMAGE UPLOAD */
    if (req.files && req.files.length > 0) {
      profileImage = "/uploads/" + req.files[0].filename
    } else {
      return res.status(400).send({
        status: false,
        message: "Profile image is required"
      })
    }

    const newUser = await userModel.create({
      fname,
      lname,
      email,
      phone,
      password: hashedPassword,
      address: parsedAddress,   // ✅ FIXED HERE
      profileImage
    })

    return res.status(201).send({
      status: true,
      message: "User created successfully",
      data: {
        _id: newUser._id,
        fname: newUser.fname,
        lname: newUser.lname,
        email: newUser.email,
        phone: newUser.phone,
        profileImage: newUser.profileImage
      }
    })

  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message
    })
  }
}


/* ============================================================= */
/* LOGIN USER                                                    */
/* ============================================================= */

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password)
      return res.status(400).send({
        status: false,
        message: "Email and password required"
      })

    const user = await userModel.findOne({ email })
    if (!user)
      return res.status(400).send({
        status: false,
        message: "Invalid email or password"
      })

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch)
      return res.status(400).send({
        status: false,
        message: "Invalid email or password"
      })

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    )

    return res.status(200).send({
      status: true,
      message: "Login successful",
      data: {
        userId: user._id,
        token
      }
    })

  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message
    })
  }
}


/* ============================================================= */
/* GET USER PROFILE                                              */
/* ============================================================= */

const getUser = async (req, res) => {
  try {
    const userId = req.params.userId

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).send({
        status: false,
        message: "Invalid userId"
      })

    const user = await userModel.findById(userId).select("-password")

    if (!user)
      return res.status(404).send({
        status: false,
        message: "User not found"
      })

    return res.status(200).send({
      status: true,
      data: user
    })

  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message
    })
  }
}


/* ============================================================= */
/* UPDATE USER                                                   */
/* ============================================================= */

const updateUser = async (req, res) => {
  try {
    const userId = req.params.userId

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).send({
        status: false,
        message: "Invalid userId"
      })

    const user = await userModel.findById(userId)
    if (!user)
      return res.status(404).send({
        status: false,
        message: "User not found"
      })

    const updateData = { ...req.body }

    /* Parse address if updating */
    if (updateData.address && typeof updateData.address === "string") {
      updateData.address = JSON.parse(updateData.address)
    }

    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10)
    }

    if (req.files && req.files.length > 0) {
      updateData.profileImage = "/uploads/" + req.files[0].filename
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).select("-password")

    return res.status(200).send({
      status: true,
      message: "User updated successfully",
      data: updatedUser
    })

  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message
    })
  }
}

module.exports = {
  createUser,
  userLogin,
  getUser,
  updateUser
}
