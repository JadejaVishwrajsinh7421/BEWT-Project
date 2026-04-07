const mongoose = require("mongoose");

const buildingSchema = new mongoose.Schema(
  {
    buildingName: { type: String, required: true, trim: true },
    buildingNumber: { type: String, required: true, unique: true, trim: true },
    totalFloors: { type: Number, required: true, min: 1 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Building", buildingSchema);