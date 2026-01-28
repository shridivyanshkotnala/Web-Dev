import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import { errorHandler, routenotfound } from './src/middlewares/errorMiddleware'
import router from './src/routes/indexRoutes'

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    credentials: true
}))

app.use(express.json({limit : "16kb"}));

app.use(express.urlencoded({
    extended: true,
    limit: "16kb"
}))

app.use(cookieParser());

app.use(morgan('dev'));

app.use("/api",router);

app.use(routenotfound)
app.use(errorHandler)

export default app