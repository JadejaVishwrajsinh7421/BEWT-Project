const express = require("express");
const { getMaintenance, getMaintenanceById, createMaintenance, updateMaintenanceStatus, updateMaintenance, deleteMaintenance } = require("../controllers/maintenanceController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.route("/").get(protect, getMaintenance).post(protect, authorize("admin", "approver"), createMaintenance);
router.patch("/:id/status", protect, authorize("admin", "approver"), updateMaintenanceStatus);
router.get("/:id", protect, getMaintenanceById);
router.put("/:id", protect, authorize("admin", "approver"), updateMaintenance);
router.delete("/:id", protect, authorize("admin", "approver"), deleteMaintenance);

module.exports = router;