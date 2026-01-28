const path = require('path')
require("dotenv").config({ path: path.join(__dirname, ".env") }) // load .env from this project folder

const mongoose = require("mongoose")
const connectDB = require("./src/db/index")
const express = require("express")

const app = express()

// Wrap in async IIFE to await DB connection
;(async () => {
  await connectDB()
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
  })
})()