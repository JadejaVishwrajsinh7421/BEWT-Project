const Facility = require("../models/Facility");

const getFacilityById = async (req, res) => {
  try {
    const data = await Facility.findById(req.params.id).populate("resource", "resourceName");
    if (!data) return res.status(404).json({ message: "Facility not found" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFacilities = async (req, res) => {
  try {
    const data = await Facility.find().populate("resource", "resourceName").sort({ facilityName: 1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createFacility = async (req, res) => {
  try {
    const { resource, facilityName, details } = req.body;
    if (!resource || !facilityName) {
      return res.status(400).json({ message: "resource and facilityName are required" });
    }
    const created = await Facility.create({ resource, facilityName, details });
    const populated = await created.populate("resource", "resourceName");
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteFacility = async (req, res) => {
  try {
    const deleted = await Facility.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Facility not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateFacility = async (req, res) => {
  try {
    const { resource, facilityName, details } = req.body;
    const updated = await Facility.findByIdAndUpdate(
      req.params.id,
      { resource, facilityName, details },
      { new: true, runValidators: true }
    ).populate("resource", "resourceName");
    if (!updated) return res.status(404).json({ message: "Facility not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFacilities, getFacilityById, createFacility, updateFacility, deleteFacility };