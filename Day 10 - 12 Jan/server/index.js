import "./loadenv.js"
import connectdb from "./src/db/dbconnect.js"
import app from './app.js'


console.log("MONGODB ENV FILE SUCCESSFULLY LOADED : ", process.env.MONGODB_URL)

;(async() => {
    await connectdb();
    app.listen(process.env.PORT, () => {
        console.log("Finally Server has been started and is running on : ", process.env.PORT)
    })
})()