const router = require("express").Router();
const { getTrips } = require("../controllers/tripController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getTrips);

module.exports = router;
