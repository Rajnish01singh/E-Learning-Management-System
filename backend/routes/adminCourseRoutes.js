
const express = require("express");
const router = express.Router();

const {
  getPendingCourses,
  approveCourse,
  rejectCourse,
} = require("../controllers/adminCourseController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// All routes require Admin authentication
router.use(protect, authorizeRoles("admin"));

// Get all pending courses
router.get("/pending", getPendingCourses);

// Approve a course
router.put("/:id/approve", approveCourse);

// Reject a course
router.put("/:id/reject", rejectCourse);

module.exports = router;
