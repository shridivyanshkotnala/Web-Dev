import { asynchandler } from '../utils/asynchandler.js'
import {ApiError} from '../utils/ApiError.js'
import { User } from '../models/user.js'
import { ApiResponse } from '../utils/ApiResponse.js'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'

//Making JWT refresh and access tokens generating function
const generateAccessAndRefreshToken = async(userid) =>{
    
}

//Register USER
const registerUser = asynchandler(async(req, res)=>{
    const {email, username , password} = req.body || {}

    if (!req.body){
        throw new ApiError(400, "Request Body did'nt recieved at server")
    }
    if(!email || !username || !password) {
        throw new ApiError(400, "Please provide all the necessary fields for Registration")
    }

    const existingUser = await User.findOne({
        $or : [
            {email},{username}
        ]
    })

    if (!existingUser){
        throw new ApiError(400, "User Already exists in the database, Enter a new Entry")
    }

    const userpush = await User.create({
        email,
        username,
        password
    })

    const checkuser = await User.findById(userpush._id).select("-password -refreshToken")

    if (!checkuser){
        throw new ApiError(500, "Server side problem occured while storing data to database")
    }

    //finally sending the response back to the server 

    return res.status(200).json(
        new ApiResponse(
            200, userpush,
            "User has been registered successfully"
        )
    )
})

//Now making login controller
const loginUser = asynchandler(async(req,res)=>{
    
})