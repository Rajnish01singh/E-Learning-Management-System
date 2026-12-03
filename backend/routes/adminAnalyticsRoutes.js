const express = require("express");
const router = express.Router();

const {
  getAdminAnalytics,
} = require("../controllers/adminAnalyticsController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Admin-only access
router.use(protect, authorizeRoles("admin"));

// Get dashboard analytics
router.get("/", getAdminAnalytics);

module.exports = router;