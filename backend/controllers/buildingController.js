const Building = require("../models/Building");

const getBuildingById = async (req, res) => {
  try {
    const data = await Building.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Building not found" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBuildings = async (req, res) => {
  try {
    const data = await Building.find().sort({ buildingName: 1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBuilding = async (req, res) => {
  try {
    const { buildingName, buildingNumber, totalFloors } = req.body;
    if (!buildingName || !buildingNumber || !totalFloors) {
      return res.status(400).json({ message: "buildingName, buildingNumber and totalFloors are required" });
    }
    const created = await Building.create({ buildingName, buildingNumber, totalFloors });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBuilding = async (req, res) => {
  try {
    const updated = await Building.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: "Building not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBuilding = async (req, res) => {
  try {
    const deleted = await Building.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Building not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBuildings, getBuildingById, createBuilding, updateBuilding, deleteBuilding };