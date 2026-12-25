const router = require("express").Router();
const { getBusLines } = require("../controllers/busLineController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getBusLines);

module.exports = router;
