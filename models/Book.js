import mongoose from "mongoose";

export default mongoose.model(
  "Book",
  new mongoose.Schema(
    {
      title: String,
      author: String,
      genre: String,
      cover: String,
      status: { type: String, default: "Available" },
    },
    { timestamps: true }
  )
);
