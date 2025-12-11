import mongoose, { Schema } from "mongoose"


const userSchema = new Schema({

    googleId: {
        type: String,
        required: true,
        unique: true
    },
    displayName: String,
    email: String

}, { timestamps: true })


export const User = mongoose.model("User", userSchema)