const Booking = require("../models/Booking");

const hasConflict = async (resourceId, startDateTime, endDateTime, excludeId = null) => {
  const query = {
    resource: resourceId,
    status: { $in: ["pending", "approved"] },
    startDateTime: { $lt: endDateTime },
    endDateTime: { $gt: startDateTime }
  };

  if (excludeId) query._id = { $ne: excludeId };

  const conflict = await Booking.findOne(query);
  return Boolean(conflict);
};

const createBooking = async (req, res) => {
  try {
    const { resource, startDateTime, endDateTime } = req.body;
    if (!resource || !startDateTime || !endDateTime) {
      return res.status(400).json({ message: "resource, startDateTime and endDateTime are required" });
    }

    const start = new Date(startDateTime);
    const end = new Date(endDateTime);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
      return res.status(400).json({ message: "Invalid booking time range" });
    }

    const conflict = await hasConflict(resource, start, end);
    if (conflict) return res.status(409).json({ message: "Resource is not available for selected time range" });

    const created = await Booking.create({
      resource,
      user: req.user._id,
      startDateTime: start,
      endDateTime: end,
      status: "pending"
    });

    const populated = await created.populate([
      { path: "resource", select: "resourceName" },
      { path: "user", select: "name email role" }
    ]);

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const checkAvailability = async (req, res) => {
  try {
    // Accept both ?resource=... (frontend) and ?resourceId=... (legacy)
    const resourceId = req.query.resource || req.query.resourceId;
    const { startDateTime, endDateTime } = req.query;
    if (!resourceId || !startDateTime || !endDateTime) {
      return res.status(400).json({ message: "resource, startDateTime and endDateTime are required" });
    }

    const conflict = await hasConflict(resourceId, new Date(startDateTime), new Date(endDateTime));
    res.json({ available: !conflict, message: conflict ? "Time slot is already booked" : "Resource is available" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const data = await Booking.find({ user: req.user._id })
      .populate("resource", "resourceName")
      .populate("approver", "name")
      .sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const data = await Booking.find()
      .populate("resource", "resourceName")
      .populate("user", "name email")
      .populate("approver", "name")
      .sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, checkAvailability, getMyBookings, getAllBookings, hasConflict };