import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    title: { type: String, required:true },
    date : { type : Date, default : Date.now },
    priority : {
        type : String,
        enum : ["high", "medium", "normal", "low"],
        default : "normal"
    },
    stage : {
        type : String,
        default : "todo",
        enum : ["todo", "in progress", "completed"]
    },
    activities : [
        {

        type : {
            type : String,
            default : "assigned",
            enum : [ "assigned", "started", "in progress", "completed", "bug", "commented"]
        },
        activity : String,  // it just descibes how the activity is like "Task assigned to Rahul" or "Please fix this ASAP" in string format
        date : { type : Date, default: Date.now },
        by : { type : mongoose.Schema.Types.ObjectId, ref : "User" }

        }
    ],
    // the output data of storage of activities will be an array of objects like this
//     activities: [
//   {
//     "type": "assigned",
//     "activity": "Task assigned to Rahul",
//     "date": "...",
//     "by": "user1"
//   },
//   {
//     "type": "commented",
//     "activity": "Please fix this ASAP",
//     "date": "...",
//     "by": "user2"
//   }
// ]
    subTasks : [
        {
            title : String, 
            date : Date,
            tag : String,
        }
    ],
    assets : [String],
    team : [{type : mongoose.Schema.Types.ObjectId, ref : "User"}],
    isTrashed : { type : Boolean, default : false }
}, { timestamps: true }
)

export const Task = mongoose.model("Task", taskSchema);