
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
require("dotenv").config({ path: path.join(__dirname, ".env") }); // load .env from this project folder

const app = express();

app.use(cors({
    origin : process.env.CORS_ORIGIN || '*', //this allows the frontend to connection to be established
    credentials : true 
}));

app.use(express.json({limit : "16kb"}));

app.use(express.urlencoded({
    extended: true,
    limit: "16kb"
}))

app.use(cookieParser());


export default app;