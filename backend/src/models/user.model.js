import mongoose, { now } from "mongoose";

const userModel = new mongoose.Schema({
    name: {
        required: true,
        type: String,
    },
    email: {
        required: true,
        unique: true,
        type: String,
    },
    clerkID: {
        required: true,
        unique: true,
        type: String,
    },
    password: {
        required: true,
        unique: true,
        type: String,
    },
    profilePic: {
        type: String,
        default: "",
    },
    lastlogin: {
        type: Date,
        default: Date.now,
    },

}, { timestamps: true });

const User = mongoose.model("User", userModel);

export default User;


