const express = require("express");
const { getResources, getResourceById, createResource, updateResource, deleteResource } = require("../controllers/resourceController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.route("/").get(protect, getResources).post(protect, authorize("admin"), createResource);
router.route("/:id").get(protect, getResourceById).put(protect, authorize("admin"), updateResource).delete(protect, authorize("admin"), deleteResource);

module.exports = router;