const Cupboard = require("../models/Cupboard");
const Shelf = require("../models/Shelf");

const getCupboards = async (req, res) => {
  try {
    const data = await Cupboard.find().populate("resource", "resourceName").sort({ cupboardName: 1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createCupboard = async (req, res) => {
  try {
    const { resource, cupboardName, totalShelves } = req.body;
    if (!resource || !cupboardName || !totalShelves) {
      return res.status(400).json({ message: "resource, cupboardName and totalShelves are required" });
    }
    const created = await Cupboard.create({ resource, cupboardName, totalShelves });
    const populated = await created.populate("resource", "resourceName");
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getShelves = async (req, res) => {
  try {
    const data = await Shelf.find().populate({ path: "cupboard", populate: { path: "resource", select: "resourceName" } });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createShelf = async (req, res) => {
  try {
    const { cupboard, shelfNumber, capacity, description } = req.body;
    if (!cupboard || !shelfNumber || capacity === undefined) {
      return res.status(400).json({ message: "cupboard, shelfNumber and capacity are required" });
    }
    const created = await Shelf.create({ cupboard, shelfNumber, capacity, description });
    const populated = await created.populate({ path: "cupboard", populate: { path: "resource", select: "resourceName" } });
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCupboards, createCupboard, getShelves, createShelf };