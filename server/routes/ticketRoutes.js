const router = require("express").Router();
const { getTickets } = require("../controllers/ticketController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getTickets);

module.exports = router;
