import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({

    subscriber : {  // who is subscribing
        type: mongoose.Schema.Types.ObjectId,
        ref : 'User'
    },
    channel :{ // to whom subscribing
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    }
}, {timestamps: true})

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export {Subscription}