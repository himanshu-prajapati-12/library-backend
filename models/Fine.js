import mongoose from "mongoose";

export default mongoose.model(
  "Fine",
  new mongoose.Schema({
    memberId: mongoose.Schema.Types.ObjectId,
    amount: Number,
    days: Number,
    status: { type: String, default: "Unpaid" },
  })
);
