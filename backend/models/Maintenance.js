const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema(
  {
    resource: { type: mongoose.Schema.Types.ObjectId, ref: "Resource", required: true },
    maintenanceType: { type: String, required: true, trim: true },
    scheduledDate: { type: Date, required: true },
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
    notes: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Maintenance", maintenanceSchema);