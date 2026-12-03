
const express = require("express");
const router = express.Router();

const {
  createLesson,
  getCourseLessons,
  updateLesson,
  deleteLesson,
} = require("../controllers/lessonController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Get all lessons of a course
router.get(
  "/course/:courseId",
  protect,
  getCourseLessons
);

// Add lesson (Instructor only)
router.post(
  "/course/:courseId",
  protect,
  authorizeRoles("instructor"),
  createLesson
);

// Update lesson (Instructor only)
router.put(
  "/:lessonId",
  protect,
  authorizeRoles("instructor"),
  updateLesson
);

// Delete lesson (Instructor only)
router.delete(
  "/:lessonId",
  protect,
  authorizeRoles("instructor"),
  deleteLesson
);

module.exports = router;
