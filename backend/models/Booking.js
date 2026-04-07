const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    resource: { type: mongoose.Schema.Types.ObjectId, ref: "Resource", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    startDateTime: { type: Date, required: true },
    endDateTime: { type: Date, required: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    approver: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

bookingSchema.index({ resource: 1, startDateTime: 1, endDateTime: 1 });

module.exports = mongoose.model("Booking", bookingSchema);