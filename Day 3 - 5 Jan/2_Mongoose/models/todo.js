const mongoose = require("mongoose")

const todoSchema = new mongoose.Schema({
    content : {
        type : String,
        required : true,
    },
    complete : {
        type : Boolean,
        default : false
    },
    createdBy : {
        type : moongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    subTodo :[
        {
// array of subTodos (Collection)
            type: mongoose.Schema.Types.ObjectId,
            ref : "SubTodo"
    }
]
},{timestamps: true})

export const Todo = mongoose.model("Todo", todoSchema) //Creating data model
