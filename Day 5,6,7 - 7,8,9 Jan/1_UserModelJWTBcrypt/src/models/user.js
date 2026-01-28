// User Model for Youtube Like Application 

const mongoose = require('mongoose');

// Password hashing and JWT
const bcrypt = require('bcrypt'); //used for encrypting password
const jwt = require('jsonwebtoken'); //used for generating token for payloads and password authentication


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

userSchema.pre("save", async function(next){ //we cannot use arrow function here as we need to access 'this' keyword, which points to the current document being saved

    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password,10); //10 is the salt rounds, higher the rounds more secure but slower the hashing process
    next();
    
})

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