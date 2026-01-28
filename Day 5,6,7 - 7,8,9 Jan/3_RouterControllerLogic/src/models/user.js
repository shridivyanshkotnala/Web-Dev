// User Model for Youtube Like Application 

import mongoose from 'mongoose';
// Password hashing and JWT
import bcrypt from "bcrypt" //used for encrypting password
import jwt from "jsonwebtoken" //used for generating token for payloads and password authentication


const userSchema = new mongoose.Schema({

    username :{
        type: String,
        required: true,
        unique: true,
        index : true,
        lowercase: true,
        trim : true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim : true
    },
    fullName:{
        type: String,
        required: true,
        trim : true,
        index : true
    },
    avatar : {
        type: String,   //Cloudinary URL
        required : true,
    },
    coverImage :{
        type: String,    //Cloudinary URL
        required : false,
    },
    watchHistory : [

        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'Video'
        }

    ],
    password : {
        type : String,
        required : true
    },
    refreshToken : {
        type : String,
        required : false
    }

},{timestamps:true});


//Hashing Password

//Using mongoose pre hook to hash password before saving the user document, pre is a middleware that runs before a specific event like save, validate, delete etc.

userSchema.pre("save", async function() {
    // we cannot use arrow function here as we need to access `this` (the document)
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10); // 10 salt rounds
});

//Password verification method (Bycrypt compare method)

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password); // this.password is the hashed password stored in the database and password is the plain text password entered by the user
    // so the parameter password is the plain text password entered by the user in the function call
}



// JWT is bearer token that as a key to access protected routes and resources

userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id : this._id,
            username : this.username,
            email : this.email,
            fullName : this.fullName
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn : process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id : this._id,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn : process.env.REFRESH_TOKEN_EXPIRY
        }
        
    )
}
        
export const User = mongoose.model('User', userSchema);