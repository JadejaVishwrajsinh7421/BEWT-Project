const express = require("express");
const { getCupboards, createCupboard, getShelves, createShelf } = require("../controllers/storageController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.route("/cupboards").get(protect, getCupboards).post(protect, authorize("admin"), createCupboard);
router.route("/shelves").get(protect, getShelves).post(protect, authorize("admin"), createShelf);

module.exports = router;