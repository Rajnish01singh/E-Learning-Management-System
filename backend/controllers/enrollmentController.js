
const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// @desc    Enroll student in a course
// @route   POST /api/enrollments/:courseId
// @access  Student only
const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    // Check whether course exists
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Students can enroll only in published courses
    if (!course.isPublished) {
      return res.status(400).json({
        success: false,
        message: "This course is not available for enrollment",
      });
    }

    // Check duplicate enrollment
    const existingEnrollment = await Enrollment.findOne({
      student: req.user.id,
      course: courseId,
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: "You are already enrolled in this course",
      });
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId,
    });

    res.status(201).json({
      success: true,
      message: "Course enrollment successful",
      enrollment,
    });
  } catch (error) {
    // Also handle duplicate enrollment caused by simultaneous requests
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "You are already enrolled in this course",
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get logged-in student's enrollments
// @route   GET /api/enrollments/my
// @access  Student only
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.id,
    })
      .populate("course")
      .sort({ enrolledAt: -1 });

    res.status(200).json({
      success: true,
      count: enrollments.length,
      enrollments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  enrollCourse,
  getMyEnrollments,
};
