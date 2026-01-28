import { asynchandler } from '../utils/asynchandler.js'
import {ApiError} from '../utils/ApiError.js'
import { User } from '../models/user.js'
import { uploadToCloudinary } from '../utils/cloudinary.js'
import { ApiResponse } from '../utils/ApiResponse.js'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'

//function for generation of Jwt token for user authentication and authorization can be added here later

const generateAccessAndRefreshToken = async(userId) =>{
    try {
        const user = await User.findById(userId)
        if (!user){
            throw new ApiError (404, "User not found for token generation")
        }
        
        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()

        //now storing refresh token in database for future verifications 
        user.refreshToken = refreshToken
        await user.save({validateBeforeSave : false}) // here we are skipping validation before saving as we are only updating refresh token field and not touching other fields so no need to validate them again.
        // if we don't skip validation then it may throw validation errors for other fields which are not being updated and are required fields.

        return {accessToken, refreshToken}
    } catch (error) {
        throw new ApiError(500, "Token generation failed")
    }
}


const registerUser = asynchandler(async (req, res) => {  //why we used async again here even though asynchandler is already async , reason - so that we can use await inside this function for various asynchronous operations like database calls, file uploads etc.


    //get user data from req.body from frontend

    const { username, email, fullName, password } = req.body || {}

    // validations of blank fields
    if (!req.body) {
        throw new ApiError(400, "Request body is missing or invalid")
    }
    if (!username || !email || !fullName || !password) {
        throw new ApiError(400, "All fields are required")
    }

    //Check for existing user with same email or username
    const existingUser = await User.findOne({
        $or : [                          //here $or is mongoDb operator used to check multiple fields and see if any of them matches, it returns true if any one matches, it used after $or an array is given with multiple objects and each object contains one field to be checked.
            {email },
            {username }
        ]
    })

    //File upload related using Multer extracting local paths

    //as we know req.body is provided by default by express, likewise req.file or req.files is provided by multer for file uploads

    const avatarLocalPath = req.files?.avatar[0]?.path //here ? is optional chaining operator which checks if req.files exists or not, if it exists then only it tries to access avatar property of it, similarly for accessing 0th index and path property. 
    // at 0th index there is the first property or parameter asked or any other thing you can look it in the middlewares/multer.js file

    const coverImageLocalPath = req.files?.coverImage[0]?.path
    //By this we got local paths and now we can upload these images to cloudinary or any other cloud storage

    //avatar is required field check -
    if (!avatarLocalPath){
        throw new ApiError(400, "Avatar is required")
    }

    //uploading images to cloudinary or any other cloud storage
    const avatarUploadResponse = await uploadToCloudinary(avatarLocalPath)
    const coverImageUploadResponse = await uploadToCloudinary(coverImageLocalPath)

    if (!avatarUploadResponse){
        throw new ApiError (500, "Avatar upload failed")
    }

    //create new user in database, database is far away so we need to use await here

    const newUser = await User.create({
        fullName,
        email,
        username: username.toLowerCase(),
        password,
        avatar: avatarUploadResponse.url,
        coverImage: coverImageUploadResponse?.url || "",
    })

    // check if user is created successfully
    const checkUser = await User.findById(newUser._id).select("-password -refreshToken")
    if (!checkUser) {
        throw new ApiError(500, "User registration failed, please try again later")
    }

    //send success response

    return res.status(201).json(
        new ApiResponse(201, "User registered successfully", checkUser )
    )

})


const loginUser = asynchandler (async (req,res)=>{

    const { email, username, password } = req.body || {}

    if (!req.body) {
        throw new ApiError(400, "Request body is missing or invalid")
    }

    // checking for blank fields
    if (!(email || username) || !password) {
        throw new ApiError(400, "Email or username and password are required")
    }

    //find user by email or username in database

    const user = await User.findOne({
        $or :[{username},{email}]
    })

    if (!user){
        throw new ApiError(404, "User not found, please register first")

    }
    //verifying password

    const isPasswordCorrect = await user.isPasswordCorrect(password) //calling the method defined in user model to compare passwords

    if (!isPasswordCorrect){
        throw new ApiError(401, "Incorrect password, please try again")
    }

    //generating access and refresh tokens

    const {accessToken, refreshToken} = await generateAccessAndRefreshToken(user._id)

    //Now for sending response back to frontend we need to create a user object excluding password and refresh token

    const LoggedInUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    //sending cookie to frontend for authenticaiton and authorization &  sending response back to frontend

    // here httpOnly is set to true & secure so that javascript code in frontend cannot access this cookie, it can only be sent in request headers automatically by browser for security reasons
    // these tokens cant be changed by frontend - they are set by backend only which is server side , hence no client side manipulation is possible

    return res.status(200)
    .cookie("accessToken",accessToken,{
        httpOnly : true,
        secure : true,
        maxage : 24 * 60 * 60 * 1000, //1 day in milliseconds
    })
    .cookie("refreshToken",refreshToken,{
        httpOnly : true,
        secure : true,
        maxage : 7 * 24 * 60 * 60 * 1000, //7 days in milliseconds
    })
    .json(
        new ApiResponse(200,
            {
                user : LoggedInUser, accessToken, refreshToken
                //this user object is sent to frontend to show user details in frontend after login along with access and refresh tokens, this lets user to store these tokens in local storage or any other secure place in frontend for future requests if needed and stay logged in.

            },"User logged in successfully"
        )
    )
    
})

const logoutUser = asynchandler (async (req,res)=>{
    //deleting refresh tokens
    const userlogout = await User.findByIdAndUpdate(
        req.user._id,
        {
            $set : {refreshToken : undefined}
        },
        {
            new : true
        }
    )

    //deleting cookies also and returning response 
    return res.status(200)
    .clearCookie(
        "accessToken",
        {
            httpOnly : true,
            secure : true
        })
    .clearCookie(
        "refreshToken",
        {
            httpOnly : true,
            secure : true
        }
    )
    .json(new ApiResponse(201, {}, "User logged out succesfully"))

    
})


// Now creating method to refresh access token using refresh token

const refreshRefreshToken = asynchandler(async (req,res)=>{

    const incomingRefreshTokenByUser = req.cookies?.refreshToken || req.header.refreshToken

    if (!incomingRefreshTokenByUser){
        throw new ApiError(401,"Refresh token not found, unauthorized access")
    }

    //verifying refresh token using jwt verify method and decoding it

    const decodedToken = jwt.verify(incomingRefreshTokenByUser, process.env.REFRESH_TOKEN_SECRET)

    //finding user in database using decoded token which contain user id in payload as seen in user.js of model - it is already defined that refreshToken will have user id in payload

    const user = await User.findById(decodedToken._id)

    if (!user ){
        throw new ApiError(404, "User not found for provided refresh token")
    }

    //comparing incoming refresh token with the one stored in database for that user
    if (incomingRefreshTokenByUser !== user?.refreshToken){
        throw new ApiError(401, "Invalid refresh token, unauthorized access")
    }

    //generating new access and refresh tokens

    const {accessToken, refreshToken: newrefreshToken} = await generateAccessAndRefreshToken(user._id)

    const options = {
        httpOnly : true,
        secure : true,
    }
    //sending new tokens back to frontend in cookies and response
    return res.status(200)
    .cookie("accessToken",accessToken, options)
    .cookie("refreshToken",newrefreshToken, options)
    .json(
        new ApiResponse(200,
            {
                user : user, accessToken, refreshToken : newrefreshToken
            },"Access token refreshed successfully"
        )
    )
})



//change password function after user has logged In

const changeUserPassword = asynchandler(async (req, res)=>{

    const { oldPassword, newPassword} = req.body || {}

    if (!req.body){
        throw new ApiError(400, "Request body is missing or invalid")
    }

    const user = await User.findById(req.user._id)

    const isOldPasswordCorrect = await user.isPasswordCorrect(oldPassword)

    if (!isOldPasswordCorrect){
        throw new ApiError(401, "Old password is incorrect")
    }

    user.password = newPassword

    const updatedUserPswd = await user.save({validateBeforeSave : true})

    if (!updatedUserPswd){
        throw new ApiError(500, "Password update failed, please try again later")
    }

    return res.status(200).json(
        new ApiResponse(200,{},"Password updated successfully")
    )

})


//Get current user details function

const getCurrentUser = asynchandler (async (req,res)=>{

    return res.status(200).json(
        new ApiResponse(200,req.user,"Current user details fetched successfully")
    )
})


//Updating avatar image 
const updateAvatarImage = asynchandler (async (req,res)=>{

    const avatarLocalPath = req.file?.path

    if (!avatarLocalPath){
        throw new ApiError(400,"Please provide the avatar file")
    }

    const updateAvatarImageToCloudinary = await uploadToCloudinary(avatarLocalPath)

    if(!updateAvatarImageToCloudinary.url){
        throw new ApiError(400, "Error While Uploading Avatar Image")
    }


    const user = await User.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                    avatar : updateAvatarImageToCloudinary.url
            }
        },
        {
            new: true
        }
    )
    //Other WAY
    // const user = await User.findById(req.user._id);

    // if(!user){
    //     throw new ApiError("No such user found to update the image")
    // }

    // user.avatar = updateAvatarImageToCloudinary.url

    // const checkInDatabaseIsImageUpdated = await user.save({validateBeforeSave : false})

    // if(!checkInDatabaseIsImageUpdated){
    //     throw new ApiError(500,"Error occured while updating password to the database")
    // }

    return res.status(200).json(
        new ApiResponse(200, {}, "Your Avatar Image is updated successfully")
    )
})



//User Channel Profile details get request (Pipeline)
const getUserChannelProfile = asynchandler(async (req,res)=>{
    const {username} = req.params

    if (!username?.trim()){
        throw new ApiError(400, "username is missing")
    }

    const channel = await User.aggregate([
        { //Level 1 pipeline
            $match : {
                username : username?.toLowerCase()
            },
            
        },
        { //Level 2 pipeline
            $lookup :{
                from : "subscriptions",
                localField : "_id",
                foreignField: "channel", //select all documents with same channel names
                as : "subscribers"
            }
        },
        {
            $lookup : {
                from : "subscriptions",
                localField : "_id",
                foreignField: "subscriber",
                as : "subscribedto"
            
            }
        },
        { //adding various fields for subscriber count & channel subscribed too count for each user
            $addFields:{
                subscribersCount:{
                    $size : "$subscribers"
                },
                channelSubscribedToCount :{
                    $size : "$subscribedto"
                },
            $lookup : {
                from : "subscriptions",
                isSubscribed :{
                    $cond :{
                        if :{ $in : [req.user._id, "$subscribers.subscriber"]} ,//on the basis of current logged in user, it takes its id and then searches throughout $subscribers who have subscribed
                        then : true,
                        else : false
                    }
                }
            }
        },{
            $project:{ // this shows the channel page which has all the details so just add all the details and mark them 1 so that fiels can be displayed on the user output
                fullName:1,
                email: 1,
                subscribersCount:1
            }
        }
    ]) 

    return res.status(200)
    .json(
        new ApiResponse(
            200,
            channel[0],
            "Channel data fetched successfully"
        )
    )

})


//Getting WatchHistory 
const geUserWatchHistory = asynchandler(async (req,res)=>{
    //here we are not declaring any const for storing the req.user._id , instead we will directly access it from mongoose under pipleines

    const user = await User.aggregate(
        [
            {
                $match:{
                    _id: new mongoose.Types.ObjectId(req.user._id)
                }
            },
            {
                $lookup:{
                    from: "videos",
                    localField:"watchHistory",
                    foreignField: "_id",//video Id
                    as : "watchHistory",
                    //creating subpipeline for accessing that user tyoe "Owner" details - to show his/her channel details in short below the videos in watchHistory
                    pipeline:[
                        {
                            $lookup:{
                                from: "users",
                                localField:"owner", 
                                foreignField: "_id" ,//user_id
                                as: "owner",
                                //creating pipeline again to only project actually needed info under the video for display like we only need channel name(full name), avatar , username
                                pipeline:[
                                    {
                                        $project:{
                                            fullName:1,
                                            username:1,
                                            avatar:1
                                        }
                                    }
                                ]
                            }
                        },
                        {
                            $addFields:{
                                owner:{
                                    $first: "$owner"
                                }
                            }
                        }
                    ]
                }
            }
        ]
    )

    return res.status(200)
    .json(
        new ApiResponse(
            200,
            user[0].watchHistory,
            "Watch History Fetched successfully"
        )
    )
})


export { registerUser, loginUser, logoutUser,refreshRefreshToken, changeUserPassword, getCurrentUser ,getUserChannelProfile,geUserWatchHistory, updateAvatarImage }
 

