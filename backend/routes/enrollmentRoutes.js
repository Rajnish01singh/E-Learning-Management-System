
const express = require("express");
const router = express.Router();

const {
  enrollCourse,
  getMyEnrollments,
} = require("../controllers/enrollmentController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Enroll in a course (Student only)
router.post(
  "/:courseId",
  protect,
  authorizeRoles("student"),
  enrollCourse
);

// Get my enrolled courses (Student only)
router.get(
  "/my",
  protect,
  authorizeRoles("student"),
  getMyEnrollments
);

module.exports = router;
