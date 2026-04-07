const express = require("express");
const {
  getResourceTypes,
  getResourceTypeById,
  createResourceType,
  updateResourceType,
  deleteResourceType
} = require("../controllers/resourceTypeController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.route("/").get(protect, getResourceTypes).post(protect, authorize("admin"), createResourceType);
router.route("/:id").get(protect, getResourceTypeById).put(protect, authorize("admin"), updateResourceType).delete(protect, authorize("admin"), deleteResourceType);

module.exports = router;