import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    name : {type: String, required: true},
    title: {type: String, required: true},
    role : {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required:true},
    isAdmin : {type: Boolean, default: false, required:true},
    isActive : {type: Boolean, default:true , required: true},
    tasks : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    },

}, { timestamps: true });



userSchema.pre("save", async function() {
    // we cannot use arrow function here as we need to access `this` (the document)
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10); // 10 salt rounds
});

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password); // this.password is the hashed password stored in the database and password is the plain text password entered by the user
    // so the parameter password is the plain text password entered by the user in the function call
}


// JWT Token Generation Methods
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

// Export the User model

export const User = mongoose.model("User", userSchema);


