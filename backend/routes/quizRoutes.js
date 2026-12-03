const express = require("express");
const router = express.Router();

const {
  createQuiz,
  getInstructorQuizzes,
  getCourseQuizzes,
  getQuizById,
  getQuizForAttempt,
  updateQuiz,
  deleteQuiz,
} = require("../controllers/quizController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// All routes require login
router.use(protect);

// Instructor routes
router.post("/course/:courseId", authorizeRoles("instructor"), createQuiz);

router.get(
  "/instructor/my",
  authorizeRoles("instructor"),
  getInstructorQuizzes,
);

router.get("/:id/attempt", authorizeRoles("student"), getQuizForAttempt);

router.put("/:id", authorizeRoles("instructor"), updateQuiz);

router.delete("/:id", authorizeRoles("instructor"), deleteQuiz);

// Student route
router.get("/course/:courseId", authorizeRoles("student"), getCourseQuizzes);

// Instructor/Admin route
router.get("/:id", authorizeRoles("instructor", "admin"), getQuizById);

module.exports = router;
