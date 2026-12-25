const router = require("express").Router();
const { getChouffeurs } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getChouffeurs);

module.exports = router;
