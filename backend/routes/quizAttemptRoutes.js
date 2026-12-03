
const express = require("express");
const router = express.Router();

const {
  submitQuiz,
  getMyQuizResults,
} = require("../controllers/quizAttemptController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// All routes require student login
router.use(protect, authorizeRoles("student"));

// Submit Quiz
router.post("/:quizId/submit", submitQuiz);

// Get My Quiz Results
router.get("/my-results", getMyQuizResults);

module.exports = router;
