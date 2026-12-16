const express = require("express")
const app = express()
const cors = require("cors")

require("dotenv").config()

const connectDB = require("./config/db")
const PORT = process.env.PORT || 5000

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(express.static("public"))

// API routes
app.use("/api/items", require("./routes/items"))
app.use("/api/payment", cors(), require("./routes/payment"))

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({ status: "healthy" })
})

// Connect to MongoDB and start server
connectDB().then(() => {
    app.listen(PORT, "0.0.0.0", () => {
        console.log("Server is running on port", PORT)
    })
})
