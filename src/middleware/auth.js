const jwt = require("jsonwebtoken")
const { isValidObjectId } = require("mongoose")
const userModel = require("../models/userModel")

/* ============================================================= */
/* AUTHENTICATION                                                */
/* ============================================================= */

const authentication = async (req, res, next) => {
  try {
    let token = req.headers.authorization

    if (!token)
      return res.status(400).send({
        status: false,
        message: "Token is required!"
      })

    if (!token.startsWith("Bearer "))
      return res.status(400).send({
        status: false,
        message: "Invalid token format"
      })

    token = token.split(" ")[1]

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err)
        return res.status(401).send({
          status: false,
          message: "Token may be expired or invalid!"
        })

      req.userId = decoded.userId
      next()
    })

  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message
    })
  }
}


/* ============================================================= */
/* AUTHORISATION                                                 */
/* ============================================================= */

const authorisation = async (req, res, next) => {
  try {
    const paramUserId = req.params.userId
    const tokenUserId = req.userId

    if (!isValidObjectId(paramUserId))
      return res.status(400).send({
        status: false,
        message: "Invalid userId"
      })

    if (paramUserId !== tokenUserId)
      return res.status(403).send({
        status: false,
        message: "You are not authorised to perform this action"
      })

    next()

  } catch (error) {
    return res.status(500).send({
      status: false,
      message: error.message
    })
  }
}

module.exports = { authentication, authorisation }
