const express = require("express");
const { createBooking, checkAvailability, getMyBookings, getAllBookings } = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/availability", protect, checkAvailability);
router.get("/mine", protect, getMyBookings);
router.get("/", protect, authorize("admin", "approver"), getAllBookings);
router.post("/", protect, authorize("user", "admin", "approver"), createBooking);

module.exports = router;