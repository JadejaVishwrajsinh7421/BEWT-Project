const Resource = require("../models/Resource");
const Booking = require("../models/Booking");
const Maintenance = require("../models/Maintenance");

const getDashboardStats = async (req, res) => {
  try {
    const now = new Date();

    const [
      totalResources,
      totalBookings,
      pendingApprovals,
      upcomingBookings,
      maintenanceAlerts,
      monthlyUsage
    ] = await Promise.all([
      Resource.countDocuments(),
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.find({ startDateTime: { $gte: now }, status: "approved" })
        .populate("resource", "resourceName")
        .populate("user", "name")
        .sort({ startDateTime: 1 })
        .limit(10),
      Maintenance.find({ status: "pending", scheduledDate: { $lte: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 14) } })
        .populate("resource", "resourceName")
        .sort({ scheduledDate: 1 })
        .limit(10),
      Booking.aggregate([
        { $match: { status: "approved" } },
        {
          $group: {
            _id: {
              year: { $year: "$startDateTime" },
              month: { $month: "$startDateTime" }
            },
            count: { $sum: 1 }
          }
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
        { $limit: 12 }
      ])
    ]);

    res.json({
      totalResources,
      totalBookings,
      pendingApprovals,
      upcomingBookings,
      maintenanceAlerts,
      monthlyUsage: monthlyUsage.map((m) => ({
        label: `${m._id.year}-${String(m._id.month).padStart(2, "0")}`,
        count: m.count
      }))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats };