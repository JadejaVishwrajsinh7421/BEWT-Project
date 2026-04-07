const mongoose = require("mongoose");

const facilitySchema = new mongoose.Schema(
  {
    resource: { type: mongoose.Schema.Types.ObjectId, ref: "Resource", required: true },
    facilityName: { type: String, required: true, trim: true },
    details: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Facility", facilitySchema);