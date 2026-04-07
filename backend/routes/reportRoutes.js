const express = require("express");
const {
  getResourceWiseBookingReport,
  getResourceTypeUsageReport,
  getMaintenanceHistoryReport,
  getMonthlySummaryReport
} = require("../controllers/reportController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/resource-wise", protect, authorize("admin", "approver"), getResourceWiseBookingReport);
router.get("/resource-type-usage", protect, authorize("admin", "approver"), getResourceTypeUsageReport);
router.get("/maintenance-history", protect, authorize("admin", "approver"), getMaintenanceHistoryReport);
router.get("/monthly-summary", protect, authorize("admin", "approver"), getMonthlySummaryReport);

module.exports = router;