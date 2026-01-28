const mongoose = require("mongoose")
const { DB_NAME } = require("../../constant")

const connectDB = async () => {
    try {
        const rawUri = process.env.MONGODB_URI || process.env.MONGO_URI || ''

        // If the provided URI already includes the mongodb scheme, use it as-is.
        // Otherwise assume it's a host and build a full connection string.
        const connectionString = /^mongodb(\+srv)?:\/\//.test(rawUri)
            ? rawUri
            : `mongodb://${rawUri}/${DB_NAME}`

        const connectionInstance = await mongoose.connect(connectionString)
        console.log(`\nSuccess!! MONGODB Server Database connected with Host : ${connectionInstance.connection.host}`)
    } catch (error) {
        console.error("Sorry an Error Occured :", error)
        process.exit(1)
    }
}

module.exports = connectDB;