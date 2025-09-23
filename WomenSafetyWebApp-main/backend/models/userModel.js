const mongoose = require("mongoose");

const UserSchema = mongoose.Schema(
  {
    uname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: [true, "This email is already in use"],
      required: true
    },
    profile: {
      type: String,
    },
    phoneNo: {
      type: String,
      unique: [true, "This phone number is already in use"],
    },
    password: {
      type: String,
      required: true
    },
    gender: {
      type: String,
      enum: ["male", "female"],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
      default: null,
    },
    city: {
      type: String,
    },
    emergencyNo: {
      type: String,
    },
    emergencyMail: {
      type: String,
    },
    pinCode: {
      type: String,
    },
    address: {
      type: String,
    },
    role: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    extraPhone1: {
      type: String,
    },
    extraPhone2: {
      type: String,
    },
    extraEmail1: {
      type: String,
    },
    extraEmail2: {
      type: String,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", UserSchema);
module.exports = { User, UserSchema };
