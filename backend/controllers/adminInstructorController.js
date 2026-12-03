
const User = require("../models/User");

// GET all registered instructors
const getAllInstructors = async (req, res) => {
  try {
    const instructors = await User.find({ role: "instructor" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: instructors.length,
      instructors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch instructors",
      error: error.message,
    });
  }
};

// ACTIVATE or DEACTIVATE an instructor
const updateInstructorStatus = async (req, res) => {
  try {
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false",
      });
    }

    const instructor = await User.findOne({
      _id: req.params.id,
      role: "instructor",
    });

    if (!instructor) {
      return res.status(404).json({
        success: false,
        message: "Instructor not found",
      });
    }

    instructor.isActive = isActive;
    await instructor.save();

    res.status(200).json({
      success: true,
      message: `Instructor ${isActive ? "activated" : "deactivated"} successfully`,
      instructor: {
        id: instructor._id,
        name: instructor.name,
        email: instructor.email,
        role: instructor.role,
        isActive: instructor.isActive,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update instructor status",
      error: error.message,
    });
  }
};

// RESET INSTRUCTOR PASSWORD (Admin only)
const resetInstructorPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const instructor = await User.findOne({
      _id: req.params.id,
      role: "instructor",
    });

    if (!instructor) {
      return res.status(404).json({
        success: false,
        message: "Instructor not found",
      });
    }

    instructor.password = newPassword;

    // User model automatically hashes the password
    await instructor.save();

    res.status(200).json({
      success: true,
      message: "Instructor password reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to reset instructor password",
      error: error.message,
    });
  }
};

// DELETE an instructor
const deleteInstructor = async (req, res) => {
  try {
    const instructor = await User.findOneAndDelete({
      _id: req.params.id,
      role: "instructor",
    });

    if (!instructor) {
      return res.status(404).json({
        success: false,
        message: "Instructor not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Instructor deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete instructor",
      error: error.message,
    });
  }
};

module.exports = {
  getAllInstructors,
  updateInstructorStatus,
  resetInstructorPassword,
  deleteInstructor,
};
