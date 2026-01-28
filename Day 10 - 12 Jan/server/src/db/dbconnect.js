import mongoose from "mongoose";

const connectdb = async () => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URL)
        console.log(`MongoDB Connected Successfully : ${connectionInstance.connection.host}`)

    } catch (error) {
        console.error("Shit there was a problem in connection with MONGODB",error)
        process.exit(1)
    }
}

export default connectdb