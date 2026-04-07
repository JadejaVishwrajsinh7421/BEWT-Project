const Resource = require("../models/Resource");

const getResourceById = async (req, res) => {
  try {
    const data = await Resource.findById(req.params.id)
      .populate("resourceType", "typeName")
      .populate("building", "buildingName buildingNumber");
    if (!data) return res.status(404).json({ message: "Resource not found" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getResources = async (req, res) => {
  try {
    const data = await Resource.find()
      .populate("resourceType", "typeName")
      .populate("building", "buildingName buildingNumber")
      .sort({ resourceName: 1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createResource = async (req, res) => {
  try {
    const { resourceName, resourceType, building, floorNumber, description } = req.body;
    if (!resourceName || !resourceType || !building || floorNumber === undefined) {
      return res.status(400).json({ message: "resourceName, resourceType, building and floorNumber are required" });
    }
    const created = await Resource.create({ resourceName, resourceType, building, floorNumber, description });
    const populated = await created.populate(["resourceType", "building"]);
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateResource = async (req, res) => {
  try {
    const updated = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate("resourceType", "typeName")
      .populate("building", "buildingName buildingNumber");
    if (!updated) return res.status(404).json({ message: "Resource not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteResource = async (req, res) => {
  try {
    const deleted = await Resource.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Resource not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getResources, getResourceById, createResource, updateResource, deleteResource };