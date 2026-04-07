const Maintenance = require("../models/Maintenance");

const getMaintenanceById = async (req, res) => {
  try {
    const data = await Maintenance.findById(req.params.id)
      .populate("resource", "resourceName");
    if (!data) return res.status(404).json({ message: "Maintenance record not found" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMaintenance = async (req, res) => {
  try {
    const data = await Maintenance.find()
      .populate("resource", "resourceName")
      .sort({ scheduledDate: 1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createMaintenance = async (req, res) => {
  try {
    const { resource, maintenanceType, scheduledDate, status, notes } = req.body;
    if (!resource || !maintenanceType || !scheduledDate) {
      return res.status(400).json({ message: "resource, maintenanceType and scheduledDate are required" });
    }

    const created = await Maintenance.create({
      resource,
      maintenanceType,
      scheduledDate,
      status: status || "pending",
      notes
    });

    const populated = await created.populate("resource", "resourceName");
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMaintenanceStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    if (!["pending", "completed"].includes(status)) {
      return res.status(400).json({ message: "status must be pending or completed" });
    }

    const updated = await Maintenance.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true, runValidators: true }
    ).populate("resource", "resourceName");

    if (!updated) return res.status(404).json({ message: "Maintenance record not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMaintenance = async (req, res) => {
  try {
    const { resource, maintenanceType, scheduledDate, status, notes } = req.body;
    const updated = await Maintenance.findByIdAndUpdate(
      req.params.id,
      { resource, maintenanceType, scheduledDate, status, notes },
      { new: true, runValidators: true }
    ).populate("resource", "resourceName");

    if (!updated) return res.status(404).json({ message: "Maintenance record not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMaintenance = async (req, res) => {
  try {
    const deleted = await Maintenance.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Maintenance record not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMaintenance, getMaintenanceById, createMaintenance, updateMaintenanceStatus, updateMaintenance, deleteMaintenance };