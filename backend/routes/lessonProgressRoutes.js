
const express = require("express");
const router = express.Router();

const {
  getCourseProgress,
  markLessonComplete,
} = require("../controllers/lessonProgressController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Get progress of a course
router.get(
  "/:courseId",
  protect,
  authorizeRoles("student"),
  getCourseProgress
);

// Mark lesson as completed
router.post(
  "/:lessonId/complete",
  protect,
  authorizeRoles("student"),
  markLessonComplete
);

module.exports = router;
