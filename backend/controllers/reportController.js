const Booking = require("../models/Booking");
const Maintenance = require("../models/Maintenance");

const getResourceWiseBookingReport = async (req, res) => {
  try {
    const data = await Booking.aggregate([
      { $match: { status: "approved" } },
      { $group: { _id: "$resource", totalBookings: { $sum: 1 } } },
      {
        $lookup: {
          from: "resources",
          localField: "_id",
          foreignField: "_id",
          as: "resource"
        }
      },
      { $unwind: "$resource" },
      { $project: { _id: 0, resourceId: "$resource._id", resourceName: "$resource.resourceName", totalBookings: 1 } },
      { $sort: { totalBookings: -1 } }
    ]);

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getResourceTypeUsageReport = async (req, res) => {
  try {
    const data = await Booking.aggregate([
      { $match: { status: "approved" } },
      {
        $lookup: {
          from: "resources",
          localField: "resource",
          foreignField: "_id",
          as: "resource"
        }
      },
      { $unwind: "$resource" },
      {
        $lookup: {
          from: "resourcetypes",
          localField: "resource.resourceType",
          foreignField: "_id",
          as: "resourceType"
        }
      },
      { $unwind: "$resourceType" },
      { $group: { _id: "$resourceType.typeName", usageCount: { $sum: 1 } } },
      { $project: { _id: 0, resourceType: "$_id", usageCount: 1 } },
      { $sort: { usageCount: -1 } }
    ]);

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMaintenanceHistoryReport = async (req, res) => {
  try {
    const data = await Maintenance.find()
      .populate("resource", "resourceName")
      .sort({ scheduledDate: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMonthlySummaryReport = async (req, res) => {
  try {
    const [bookingSummary, maintenanceSummary] = await Promise.all([
      Booking.aggregate([
        {
          $group: {
            _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" }, status: "$status" },
            count: { $sum: 1 }
          }
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } }
      ]),
      Maintenance.aggregate([
        {
          $group: {
            _id: { year: { $year: "$scheduledDate" }, month: { $month: "$scheduledDate" }, status: "$status" },
            count: { $sum: 1 }
          }
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } }
      ])
    ]);

    res.json({ bookingSummary, maintenanceSummary });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getResourceWiseBookingReport,
  getResourceTypeUsageReport,
  getMaintenanceHistoryReport,
  getMonthlySummaryReport
};