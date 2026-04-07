const mongoose = require("mongoose");

const cupboardSchema = new mongoose.Schema(
  {
    resource: { type: mongoose.Schema.Types.ObjectId, ref: "Resource", required: true },
    cupboardName: { type: String, required: true, trim: true },
    totalShelves: { type: Number, required: true, min: 1 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cupboard", cupboardSchema);