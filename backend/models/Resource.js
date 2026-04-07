const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    resourceName: { type: String, required: true, trim: true },
    resourceType: { type: mongoose.Schema.Types.ObjectId, ref: "ResourceType", required: true },
    building: { type: mongoose.Schema.Types.ObjectId, ref: "Building", required: true },
    floorNumber: { type: Number, required: true, min: 0 },
    description: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);