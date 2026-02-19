const mongoose = require("mongoose")

/* ============================================================= */
/* GENERIC VALIDATIONS                                           */
/* ============================================================= */

const isValidRequestBody = (body) => {
  return body && Object.keys(body).length > 0
}

const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id)
}

const isEmpty = (value) => {
  if (typeof value === "string" && value.trim().length === 0) return true
  return false
}

/* ============================================================= */
/* STRING VALIDATIONS                                            */
/* ============================================================= */

const isValidName = (value) => {
  return /^[A-Za-z\s]+$/.test(value)
}

const isValidTitle = (value) => {
  return /^[A-Za-z0-9\s!@#$%^&*()\-]+$/.test(value)
}

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const isValidPassword = (password) => {
  return /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,15}$/.test(password)
}

/* ============================================================= */
/* NUMBER VALIDATIONS                                            */
/* ============================================================= */

const isValidPrice = (value) => {
  return !isNaN(value) && Number(value) > 0
}

const isValidInstallments = (value) => {
  return /^[0-9]+$/.test(value)
}

const isValidNumbers = (value) => {
  return /^[0-9]+$/.test(value)
}

/* ============================================================= */
/* PHONE + ADDRESS                                               */
/* ============================================================= */

const validatePhone = (phone) => {
  return /^[6-9]\d{9}$/.test(phone)
}

const validPin = (pincode) => {
  return /^[0-9]{6}$/.test(pincode)
}

const isValidStreet = (street) => {
  return /^[A-Za-z0-9\s.,-]+$/.test(street)
}

/* ============================================================= */
/* FILE VALIDATION                                               */
/* ============================================================= */

const isValidFile = (filename) => {
  return /\.(jpg|jpeg|png)$/i.test(filename)
}

/* ============================================================= */

module.exports = {
  isValidObjectId,
  isValidRequestBody,
  isEmpty,
  isValidName,
  isValidTitle,
  isValidEmail,
  isValidPassword,
  isValidPrice,
  isValidInstallments,
  isValidNumbers,
  validatePhone,
  validPin,
  isValidStreet,
  isValidFile
}
