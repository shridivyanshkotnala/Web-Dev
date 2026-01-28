const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({

    orderPrice : {
        type : Number,
        required : true
    },
    customer : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    orderItems : [ //Used array to store all collection of order names and Items
        {
            productId : {
                type : mongoose.Schema.Types.ObjectId, //We are using Product ID to identify item uniquely 
                ref : "Product"
            },
            quantity : {
                type : Number,
                required : true
            }
        }
    ],
    address : {
        type : String,
        required : true
    },
    status :{
        type : String,
        enum : ["PENDING", "CANCELLED", "DELIVERED"],
        default : "PENDING"
    }
},{timestamps : true})

export const Order = mongoose.model("Order", orderSchema)