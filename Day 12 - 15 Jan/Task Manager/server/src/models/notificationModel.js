import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
    {
        team : [{type: mongoose.Schema.Types.ObjectId, ref : "User"}],
        text : { type: String},
        task : { type: mongoose.Schema.Types.ObjectId, ref : "Task" },
        notiType : { type: String, default:"alert", enum : ["alert", "message"]},
        isRead:[{ type: mongoose.Schema.Types.ObjectId, ref : "User"}], //It actually holds users who have read the notification, 

    }, { timestamps: true }
)

export const Notification = mongoose.model("Notification", notificationSchema);