
const express = require("express");
const router = express.Router();

const {
  getAllInstructors,
  updateInstructorStatus,
  resetInstructorPassword,
  deleteInstructor,
} = require("../controllers/adminInstructorController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// All routes are accessible only to Admin
router.use(protect, authorizeRoles("admin"));

// Get all instructors
router.get("/", getAllInstructors);

// Activate or deactivate instructor
router.put("/:id/status", updateInstructorStatus);

// Reset instructor password
router.put("/:id/reset-password", resetInstructorPassword);

// Delete instructor
router.delete("/:id", deleteInstructor);

module.exports = router;
