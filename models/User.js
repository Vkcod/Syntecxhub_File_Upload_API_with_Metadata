const mongoose = require("mongoose");

const profilePictureSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
    },
    path: {
      type: String,
    },
    url: {
      type: String,
    },
    mimetype: {
      type: String,
    },
    size: {
      type: Number,
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    profilePicture: {
      type: profilePictureSchema,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);