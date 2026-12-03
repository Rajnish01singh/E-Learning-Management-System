
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const connectDB = require("./config/db");
const testRoutes = require("./routes/testRoutes");
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const lessonProgressRoutes = require("./routes/lessonProgressRoutes");
const certificateRoutes = require("./routes/certificateRoutes");
const adminCourseRoutes = require("./routes/adminCourseRoutes");
const adminStudentRoutes = require("./routes/adminStudentRoutes");
const adminInstructorRoutes = require("./routes/adminInstructorRoutes");
const adminAnalyticsRoutes = require("./routes/adminAnalyticsRoutes");
const quizRoutes = require("./routes/quizRoutes");
const quizAttemptRoutes = require("./routes/quizAttemptRoutes");

dotenv.config();

const app = express();

// CORS configuration - must come before routes
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Handle preflight requests
app.options(/.*/, cors());

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to E-Learning Management System API",
        status: "Running"
    });
});

// Test API
app.use("/api/test", testRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/progress", lessonProgressRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/admin/courses", adminCourseRoutes);
app.use("/api/admin/students", adminStudentRoutes);
app.use("/api/admin/instructors", adminInstructorRoutes);
app.use("/api/admin/analytics", adminAnalyticsRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/quiz-attempts", quizAttemptRoutes);

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
