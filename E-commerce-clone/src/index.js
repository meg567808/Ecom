require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const multer = require("multer")
const path = require("path")
const cors = require("cors")

const routes = require("./routes/route")

const app = express()

/* ============================================================= */
/* MIDDLEWARE                                                    */
/* ============================================================= */

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
      "http://localhost:5176"
    ]
  })
)

app.use(express.json())

/* ================== MULTER LOCAL STORAGE ===================== */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/")
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname))
  }
})

const upload = multer({ storage: storage })

app.use(upload.any())

/* Make uploads folder public */
app.use("/uploads", express.static("uploads"))

/* ============================================================= */
/* DATABASE CONNECTION                                           */
/* ============================================================= */

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => {
    console.error("Database connection failed:", err.message)
    process.exit(1)
  })

/* ============================================================= */
/* ROUTES                                                        */
/* ============================================================= */

app.use("/", routes)

/* ============================================================= */
/* SERVER START                                                  */
/* ============================================================= */

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
