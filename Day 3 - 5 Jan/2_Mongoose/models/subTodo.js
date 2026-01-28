const mongoose = require("mongoose")

const subTodoSchema = new mongoose.Schema({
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

export const SubTodo = mongoose.model("SubTodo", subTodoSchema) //Creating data model
