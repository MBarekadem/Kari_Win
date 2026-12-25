const router = require("express").Router();
const { getComplaints } = require("../controllers/complaintController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getComplaints);

module.exports = router;
