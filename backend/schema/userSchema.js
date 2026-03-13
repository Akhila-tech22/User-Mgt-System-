import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      unique: true,
      required: true
    },

    password: {
      type: String,
      required: true,
      minlength: 8
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    },

    image: {         
      type: String,
      default: ""
    }

  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

export default User;