import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import userRoutes from './src/routes/user.js'



const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true
}))

app.use(express.json({limit : "16kb"}));

app.use(express.urlencoded({
    extended: true,
    limit: "16kb"
}))

app.use(cookieParser());


// Declaring route prefixes (means starting path for all routes in userRoutes) - here we will be using middlewares only as ".use"
// you can create post or get routes in routes files and they will be prefixed with /api/v1 here
app.use("/api/v1/users", userRoutes); //for user related routes

export default app;