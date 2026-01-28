import mongoose, { mongo } from 'mongoose'

const listSchema = new mongoose.Schema({
    title : {
        type : String, 
        required : true
    },
    description : {
        type : String, 
        required : true
    },
    owner : {
        type : mongoose.Types.ObjectId,
        ref : "User"
    }
}, {timestamps : true})


export const List = mongoose.model ("List", listSchema)