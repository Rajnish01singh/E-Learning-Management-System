
const LessonProgress = require("../models/LessonProgress");
const Lesson = require("../models/Lesson");
const Enrollment = require("../models/Enrollment");

// @desc    Get student progress for a course
// @route   GET /api/progress/:courseId
// @access  Enrolled Student

const getCourseProgress = async (req, res) => {
  try {
    const { courseId } = req.params;

    // Verify student enrollment
    const enrollment = await Enrollment.findOne({
      student: req.user.id,
      course: courseId,
    });

    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: "Please enroll in this course first",
      });
    }

    const lessons = await Lesson.find({ course: courseId });

    const totalLessons = lessons.length;

    const completedLessons = await LessonProgress.find({
      student: req.user.id,
      course: courseId,
      isCompleted: true,
    });

    const completedCount = completedLessons.length;

    const progress =
      totalLessons === 0
        ? 0
        : Math.round((completedCount / totalLessons) * 100);

    // Keep enrollment progress synchronized
    enrollment.progress = progress;
    enrollment.status =
      totalLessons > 0 && completedCount === totalLessons
        ? "completed"
        : "active";

    await enrollment.save();

    res.status(200).json({
      success: true,
      totalLessons,
      completedLessons: completedCount,
      progress,
      status: enrollment.status,
      completedLessonIds: completedLessons.map((item) =>
        item.lesson.toString()
      ),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// @desc    Mark lesson as completed
// @route   POST /api/progress/:lessonId/complete
// @access  Enrolled Student

const markLessonComplete = async (req, res) => {
  try {
    const { lessonId } = req.params;

    const lesson = await Lesson.findById(lessonId);

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: "Lesson not found",
      });
    }

    // Verify student enrollment
    const enrollment = await Enrollment.findOne({
      student: req.user.id,
      course: lesson.course,
    });

    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: "Please enroll in this course first",
      });
    }

    // Create or update progress record
    await LessonProgress.findOneAndUpdate(
      {
        student: req.user.id,
        lesson: lessonId,
      },
      {
        $set: {
          course: lesson.course,
          isCompleted: true,
          completedAt: new Date(),
        },
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    // Recalculate progress
    const totalLessons = await Lesson.countDocuments({
      course: lesson.course,
    });

    const completedCount = await LessonProgress.countDocuments({
      student: req.user.id,
      course: lesson.course,
      isCompleted: true,
    });

    const progress =
      totalLessons === 0
        ? 0
        : Math.round((completedCount / totalLessons) * 100);

    enrollment.progress = progress;
    enrollment.status =
      totalLessons > 0 && completedCount === totalLessons
        ? "completed"
        : "active";

    await enrollment.save();

    res.status(200).json({
      success: true,
      message: "Lesson marked as completed",
      progress,
      completedLessons: completedCount,
      totalLessons,
      status: enrollment.status,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getCourseProgress,
  markLessonComplete,
};
