const router = require("express").Router();
const { getBusStops } = require("../controllers/busStopController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getBusStops);

module.exports = router;
