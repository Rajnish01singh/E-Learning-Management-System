
const express = require("express");
const router = express.Router();

const {
  createCourse,
  getPublishedCourses,
  getMyCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Anyone can view published courses
router.get("/published", getPublishedCourses);

// Instructor can create a course
router.post("/", protect, authorizeRoles("instructor"), createCourse);

// Instructor can view their own courses
router.get("/my", protect, authorizeRoles("instructor"), getMyCourses);

// Anyone can view published course details
router.get("/:id", getCourseById);

// Only the instructor can update or delete their course
router.put("/:id", protect, authorizeRoles("instructor"), updateCourse);
router.delete("/:id", protect, authorizeRoles("instructor"), deleteCourse);

module.exports = router;
