import mongoose from "mongoose";

export const Roles = Object.freeze({
    USER: "user",
    MANAGER: "manager",
    ADMIN: "admin"
})

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
  },
  role: {
    type: String,
    required: true,
    enum: Object.values(Roles),
    default: Roles.USER
  }
});

export const User = mongoose.model("User", userSchema);
