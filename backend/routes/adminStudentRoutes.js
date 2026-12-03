
const express = require("express");
const router = express.Router();

const {
  getAllStudents,
  updateStudentStatus,
  resetStudentPassword,
  deleteStudent,
} = require("../controllers/adminStudentController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// All routes are accessible only to Admin
router.use(protect, authorizeRoles("admin"));

// Get all students
router.get("/", getAllStudents);

// Activate or deactivate a student
router.put("/:id/status", updateStudentStatus);

// Reset student password
router.put("/:id/reset-password", resetStudentPassword);

// Delete a student
router.delete("/:id", deleteStudent);

module.exports = router;
