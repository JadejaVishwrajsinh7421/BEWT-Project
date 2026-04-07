const express = require("express");
const { getBuildings, getBuildingById, createBuilding, updateBuilding, deleteBuilding } = require("../controllers/buildingController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.route("/").get(protect, getBuildings).post(protect, authorize("admin"), createBuilding);
router.route("/:id").get(protect, getBuildingById).put(protect, authorize("admin"), updateBuilding).delete(protect, authorize("admin"), deleteBuilding);

module.exports = router;