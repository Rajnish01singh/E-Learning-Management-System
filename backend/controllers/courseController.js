const Course = require("../models/Course");

// 1. Create Course (Instructor only)
const createCourse = async (req, res) => {
  try {
    const { title, description, category, price, thumbnail, duration, level } =
      req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, description and category are required",
      });
    }

    const course = await Course.create({
      title,
      description,
      category,
      price,
      thumbnail,
      duration,
      level,
      instructor: req.user.id,
      isPublished: false,
      approvalStatus: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 2. Get All Published Courses (Students)
const getPublishedCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      isPublished: true,
      approvalStatus: "approved",
    })
      .populate("instructor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 3. Get Instructor's Own Courses
const getMyCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      instructor: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 4. Get Single Course

const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate(
      "instructor",
      "name email",
    );

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Only published courses are publicly accessible
    if (!course.isPublished || course.approvalStatus !== "approved") {
      return res.status(404).json({
        success: false,
        message: "Course not found or not available",
      });
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 5. Update Course (Owner Instructor)

const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    if (course.instructor.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this course",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "category",
      "price",
      "thumbnail",
      "duration",
      "level",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        course[field] = req.body[field];
      }
    });

    // Prevent instructors from publishing unapproved courses
    if (req.body.isPublished !== undefined) {
      if (
        req.body.isPublished === true &&
        course.approvalStatus !== "approved"
      ) {
        return res.status(403).json({
          success: false,
          message: "Your course must be approved by admin before publishing",
        });
      }

      course.isPublished = req.body.isPublished;
    }

    await course.save();

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 6. Delete Course (Owner Instructor)
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    if (course.instructor.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this course",
      });
    }

    await course.deleteOne();

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createCourse,
  getPublishedCourses,
  getMyCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
