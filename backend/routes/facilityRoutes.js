const express = require("express");
const { getFacilities, getFacilityById, createFacility, updateFacility, deleteFacility } = require("../controllers/facilityController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.route("/").get(protect, getFacilities).post(protect, authorize("admin"), createFacility);
router.route("/:id").get(protect, getFacilityById).put(protect, authorize("admin"), updateFacility).delete(protect, authorize("admin"), deleteFacility);

module.exports = router;