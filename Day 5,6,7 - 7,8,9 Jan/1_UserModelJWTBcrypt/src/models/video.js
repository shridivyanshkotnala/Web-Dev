// Video Model for yt - like application

const mongoose = require('mongoose');
const mongooseap = require("mongoose-aggregate-paginate-v2");


const videoSchema = new mongoose.Schema ({

    videoFile : {
        type : String,   // Cloudinary URL
        required : true
    },
    thumbnail : {
        type : String,   // Cloudinary URL
        required : true
    },
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    duration :{
        type : Number,   // in seconds
        required : true
    },
    views : {
        type : Number,
        default : 0
    },
    isPublished : {
        type : Boolean,
        default : true 
    },
    uploadedBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    }
},{timestamps:true});

//Custom plugins using aggregate paginate
videoSchema.plugin(mongooseap);


export const Video = mongoose.model ('Video', videoSchema);