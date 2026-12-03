
const Certificate = require("../models/Certificate");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const Lesson = require("../models/Lesson");
const LessonProgress = require("../models/LessonProgress");
const User = require("../models/User");

// Generate Certificate
const generateCertificate = async (req, res) => {
    try {
        const { courseId } = req.params;
        const studentId = req.user.id;

        // 1. Check whether course exists
        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        // 2. Check student enrollment
        const enrollment = await Enrollment.findOne({
            student: studentId,
            course: courseId,
        });

        if (!enrollment) {
            return res.status(403).json({
                success: false,
                message: "You are not enrolled in this course",
            });
        }

        // 3. Get all lessons of the course
        const lessons = await Lesson.find({
            course: courseId,
        }).select("_id");

        const totalLessons = lessons.length;

        if (totalLessons === 0) {
            return res.status(400).json({
                success: false,
                message: "This course has no lessons",
            });
        }

        const lessonIds = lessons.map((lesson) => lesson._id);

        // 4. Count completed lessons
        const completedLessons = await LessonProgress.countDocuments({
            student: studentId,
            course: courseId,
            lesson: { $in: lessonIds },
            isCompleted: true,
        });

        // 5. Verify 100% completion
        const progress = Math.round(
            (completedLessons / totalLessons) * 100
        );

        if (progress !== 100) {
            return res.status(400).json({
                success: false,
                message: "Complete all lessons before generating your certificate",
                totalLessons,
                completedLessons,
                progress,
            });
        }

        // 6. Check whether certificate already exists
        const existingCertificate = await Certificate.findOne({
            student: studentId,
            course: courseId,
        });

        if (existingCertificate) {
            return res.status(200).json({
                success: true,
                message: "Certificate already exists",
                certificate: existingCertificate,
            });
        }

        // 7. Get student details
        const student = await User.findById(studentId).select("name");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        // 8. Create certificate
        const certificate = await Certificate.create({
            student: studentId,
            course: courseId,
            studentName: student.name,
            courseName: course.title,
            completionDate: new Date(),
        });

        return res.status(201).json({
            success: true,
            message: "Certificate generated successfully",
            certificate,
        });

    } catch (error) {
        console.error("Certificate Generation Error:", error);

        // Handle duplicate certificate requests
        if (error.code === 11000) {
            const certificate = await Certificate.findOne({
                student: req.user.id,
                course: req.params.courseId,
            });

            if (certificate) {
                return res.status(200).json({
                    success: true,
                    message: "Certificate already exists",
                    certificate,
                });
            }
        }

        return res.status(500).json({
            success: false,
            message: "Server error while generating certificate",
        });
    }
};


const verifyCertificate = async (req, res) => {
    try {
        const { certificateId } = req.params;

        const certificate = await Certificate.findOne({
            certificateId: certificateId.trim(),
        }).select(
            "certificateId studentName courseName completionDate"
        );

        if (!certificate) {
            return res.status(404).json({
                success: false,
                valid: false,
                message: "Certificate not found. Invalid certificate ID.",
            });
        }

        return res.status(200).json({
            success: true,
            valid: true,
            message: "Certificate verified successfully.",
            certificate,
        });

    } catch (error) {
        console.error("Certificate Verification Error:", error);

        return res.status(500).json({
            success: false,
            valid: false,
            message: "Server error while verifying certificate.",
        });
    }
};



module.exports = {
    generateCertificate,
    verifyCertificate,
};
