const express = require("express");
const { getPendingBookings, decideBooking } = require("../controllers/approvalController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/pending", protect, authorize("approver", "admin"), getPendingBookings);
router.patch("/:id", protect, authorize("approver", "admin"), decideBooking);

module.exports = router;