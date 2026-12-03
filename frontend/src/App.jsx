
import { useEffect, useState } from "react";
import API from "./services/api";

import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/dashboards/AdminDashboard";
import InstructorDashboard from "./pages/dashboards/InstructorDashboard";
import StudentDashboard from "./pages/dashboards/StudentDashboard";
import CreateCourse from "./pages/instructor/CreateCourse";
import MyCourses from "./pages/instructor/MyCourses";
import BrowseCourses from "./pages/student/BrowseCourses";
import CourseDetails from "./pages/student/CourseDetails";
import MyLearning from "./pages/student/MyLearning";
import ManageLessons from "./pages/instructor/ManageLessons";
import LearningRoom from "./pages/student/LearningRoom";
import CertificateVerification from "./pages/CertificateVerification";
import PublicNavbar from "./components/PublicNavbar";
import Home from "./pages/Home";
import ManageCourseApprovals from "./pages/admin/ManageCourseApprovals";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageInstructors from "./pages/admin/ManageInstructors";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import ManageQuizzes from "./pages/instructor/ManageQuizzes";
import StudentQuizzes from "./pages/student/StudentQuizzes";
import QuizAttempt from "./pages/student/QuizAttempt";
import QuizResult from "./pages/student/QuizResult";


// Backend connection status component
function BackendStatus() {
    const [message, setMessage] = useState("Connecting...");
    const [loading, setLoading] = useState(true);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const checkBackend = async () => {
            try {
                const response = await API.get("/test/status");

                setMessage(response.data.message);
                setIsConnected(true);
            } catch (error) {
                setMessage("Backend connection failed!");
                setIsConnected(false);
                console.error("Backend Error:", error);
            } finally {
                setLoading(false);
            }
        };

        checkBackend();
    }, []);

    return (
        <div className="container mt-3">
            <div className="alert text-center">
                <strong>Backend Status: </strong>

                {loading ? (
                    <span>Connecting...</span>
                ) : (
                    <span className={isConnected ? "text-success" : "text-danger"}>
                        {message}
                    </span>
                )}
            </div>
        </div>
    );
}


function App() {
    return (
        <>
            <BackendStatus />

            <PublicNavbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                {/* Public Browse Courses */}
                <Route path="/courses" element={<BrowseCourses />} />
                <Route path="/course/:id" element={<CourseDetails />} />

                {/* Protected Dashboard */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/instructor-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["instructor"]}>
                            <InstructorDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <StudentDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/instructor/create-course"
                    element={
                        <ProtectedRoute allowedRoles={["instructor"]}>
                            <CreateCourse />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/instructor/my-courses"
                    element={
                        <ProtectedRoute allowedRoles={["instructor"]}>
                            <MyCourses />
                        </ProtectedRoute>
                    }
                />

                {/* Protected Student Courses */}
                <Route
                    path="/student/courses"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <BrowseCourses />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/course/:id"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <CourseDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/my-learning"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <MyLearning />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/instructor/manage-lessons"
                    element={
                        <ProtectedRoute allowedRoles={["instructor"]}>
                            <ManageLessons />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/learn/:courseId"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <LearningRoom />
                        </ProtectedRoute>
                    }
                />

                {/* Public Certificate Verification */}
                <Route
                    path="/verify-certificate"
                    element={<CertificateVerification />}
                />
                <Route
                    path="/student/course/:id"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <CourseDetails />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/course-approvals"
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <ManageCourseApprovals />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/students"
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <ManageStudents />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/instructors"
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <ManageInstructors />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/analytics"
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <AdminAnalytics />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/instructor/manage-quizzes"
                    element={
                        <ProtectedRoute allowedRoles={["instructor"]}>
                            <ManageQuizzes />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/course/:courseId/quizzes"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <StudentQuizzes />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/quiz/:quizId"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <QuizAttempt />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/quiz-result"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <QuizResult />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/courses" replace />} />
            </Routes>
        </>
    );
}

export default App;

