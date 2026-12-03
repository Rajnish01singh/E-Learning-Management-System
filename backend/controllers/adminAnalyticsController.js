const User = require("../models/User");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

// Get Admin Dashboard Analytics
const getAdminAnalytics = async (req, res) => {
  try {
    const [
      totalStudents,
      totalInstructors,
      totalCourses,
      publishedCourses,
      pendingCourses,
      rejectedCourses,
      totalEnrollments,
      activeStudents,
      activeInstructors,
      recentStudents,
      recentInstructors,
      recentCourses,
      recentEnrollments,
    ] = await Promise.all([
      // Total students
      User.countDocuments({ role: "student" }),

      // Total instructors
      User.countDocuments({ role: "instructor" }),

      // Total courses
      Course.countDocuments(),

      // Published and approved courses
      Course.countDocuments({
        isPublished: true,
        approvalStatus: "approved",
      }),

      // Pending courses
      Course.countDocuments({ approvalStatus: "pending" }),

      // Rejected courses
      Course.countDocuments({ approvalStatus: "rejected" }),

      // Total enrollments
      Enrollment.countDocuments(),

      // Active students
      User.countDocuments({ role: "student", isActive: true }),

      // Active instructors
      User.countDocuments({ role: "instructor", isActive: true }),

      // Recent students
      User.find({ role: "student" })
        .select("name email createdAt isActive")
        .sort({ createdAt: -1 })
        .limit(5),

      // Recent instructors
      User.find({ role: "instructor" })
        .select("name email createdAt isActive")
        .sort({ createdAt: -1 })
        .limit(5),

      // Recent courses
      Course.find()
        .select("title category approvalStatus isPublished createdAt")
        .populate("instructor", "name email")
        .sort({ createdAt: -1 })
        .limit(5),

      // Recent enrollments
      Enrollment.find()
        .populate("student", "name email")
        .populate("course", "title")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    res.status(200).json({
      success: true,

      analytics: {
        totalStudents,
        totalInstructors,
        totalCourses,
        publishedCourses,
        pendingCourses,
        rejectedCourses,
        totalEnrollments,
        activeStudents,
        activeInstructors,
      },

      recentActivity: {
        students: recentStudents,
        instructors: recentInstructors,
        courses: recentCourses,
        enrollments: recentEnrollments,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch admin analytics",
      error: error.message,
    });
  }
};

module.exports = { getAdminAnalytics };