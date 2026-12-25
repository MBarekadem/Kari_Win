const router = require("express").Router();
const { getNotifications } = require("../controllers/notificationController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getNotifications);

module.exports = router;
