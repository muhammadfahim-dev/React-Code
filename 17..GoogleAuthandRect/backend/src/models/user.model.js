import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    googleID: {
      type: String,
      unique: true,
    },
    displayName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
