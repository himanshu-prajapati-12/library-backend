import mongoose from "mongoose";

export default mongoose.model(
  "Member",
  new mongoose.Schema(
    {
      name: String,
      email: String,
      role: String,
      photo: String,
      active: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);
