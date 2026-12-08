import mongoose, {schema} from "mongoose";

const subscriptionSchema = new Schema({
    subscriber: {
        type: Schema.types.ObjectId, // one who is subscribing
        ref:"User"
    },
    channel: {
        type: Schema.types.ObjectId, // onw to whom the subscription is being made
        ref: "User"
    }
},{timestamps: true})




export const Subscriptions = mongoose.model("Subscriptions" , subscriptionSchema)
