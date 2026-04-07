const ResourceType = require("../models/ResourceType");

const getResourceTypeById = async (req, res) => {
  try {
    const data = await ResourceType.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Resource type not found" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getResourceTypes = async (req, res) => {
  try {
    const data = await ResourceType.find().sort({ typeName: 1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createResourceType = async (req, res) => {
  try {
    const { typeName } = req.body;
    if (!typeName) return res.status(400).json({ message: "typeName is required" });
    const created = await ResourceType.create({ typeName });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateResourceType = async (req, res) => {
  try {
    const updated = await ResourceType.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: "Resource type not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteResourceType = async (req, res) => {
  try {
    const deleted = await ResourceType.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Resource type not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getResourceTypes, getResourceTypeById, createResourceType, updateResourceType, deleteResourceType };