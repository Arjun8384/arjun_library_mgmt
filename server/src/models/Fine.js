import mongoose from "mongoose";

const fineSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      required: true
    },

    issue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue",
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 0
    },

    status: {
      type: String,
      enum: ["PAID", "UNPAID"],
      default: "UNPAID"
    },

    paidAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

const Fine = mongoose.model("Fine", fineSchema);
export default Fine;
