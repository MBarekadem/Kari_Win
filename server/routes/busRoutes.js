const router = require("express").Router();
const { getBuses, createBus, getBusById } = require("../controllers/busController");
const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

router.get("/", getBuses);
router.get("/:id", getBusById);
router.post("/", protect, allowRoles("admin"), createBus);

module.exports = router;
