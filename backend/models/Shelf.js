const mongoose = require("mongoose");

const shelfSchema = new mongoose.Schema(
  {
    cupboard: { type: mongoose.Schema.Types.ObjectId, ref: "Cupboard", required: true },
    shelfNumber: { type: Number, required: true, min: 1 },
    capacity: { type: Number, required: true, min: 0 },
    description: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Shelf", shelfSchema);