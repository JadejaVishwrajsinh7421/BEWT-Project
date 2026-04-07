const Booking = require("../models/Booking");
const Maintenance = require("../models/Maintenance");
const { hasConflict } = require("./bookingController");

const getPendingBookings = async (req, res) => {
  try {
    const data = await Booking.find({ status: "pending" })
      .populate("resource", "resourceName")
      .populate("user", "name email")
      .sort({ createdAt: 1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const decideBooking = async (req, res) => {
  try {
    const { action } = req.body;
    if (!["approved", "rejected"].includes(action)) {
      return res.status(400).json({ message: "action must be approved or rejected" });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.status !== "pending") return res.status(400).json({ message: "Only pending bookings can be updated" });

    if (action === "approved") {
      const conflict = await hasConflict(booking.resource, booking.startDateTime, booking.endDateTime, booking._id);
      if (conflict) return res.status(409).json({ message: "Booking conflicts with existing approved/pending booking" });
    }

    booking.status = action;
    booking.approver = req.user._id;
    await booking.save();

    if (action === "approved") {
      await Maintenance.create({
        resource: booking.resource,
        maintenanceType: "Post Booking Check",
        scheduledDate: booking.endDateTime,
        status: "pending",
        notes: `Auto-alert created from approved booking ${booking._id}`
      });
    }

    const populated = await Booking.findById(booking._id)
      .populate("resource", "resourceName")
      .populate("user", "name email")
      .populate("approver", "name");

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPendingBookings, decideBooking };