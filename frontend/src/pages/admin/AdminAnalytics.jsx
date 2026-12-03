import { useEffect, useState } from "react";
import API from "../../services/api";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [recentActivity, setRecentActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/analytics");

      setAnalytics(response.data.analytics);
      setRecentActivity(response.data.recentActivity);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load dashboard analytics"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h4>Loading Analytics...</h4>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
        <button className="btn btn-primary" onClick={fetchAnalytics}>
          Retry
        </button>
      </div>
    );
  }

  const courseData = [
    { name: "Published", value: analytics.publishedCourses },
    { name: "Pending", value: analytics.pendingCourses },
    { name: "Rejected", value: analytics.rejectedCourses },
    {
      name: "Unpublished / Unreviewed",
      value: Math.max(
        0,
        analytics.totalCourses -
          analytics.publishedCourses -
          analytics.pendingCourses -
          analytics.rejectedCourses
      ),
    },
  ];

  const COLORS = ["#198754", "#ffc107", "#dc3545", "#6c757d"];

  const statCards = [
    {
      title: "Total Students",
      value: analytics.totalStudents,
      color: "primary",
    },
    {
      title: "Active Students",
      value: analytics.activeStudents,
      color: "success",
    },
    {
      title: "Total Instructors",
      value: analytics.totalInstructors,
      color: "info",
    },
    {
      title: "Active Instructors",
      value: analytics.activeInstructors,
      color: "success",
    },
    {
      title: "Total Courses",
      value: analytics.totalCourses,
      color: "dark",
    },
    {
      title: "Published Courses",
      value: analytics.publishedCourses,
      color: "success",
    },
    {
      title: "Pending Approvals",
      value: analytics.pendingCourses,
      color: "warning",
    },
    {
      title: "Total Enrollments",
      value: analytics.totalEnrollments,
      color: "primary",
    },
  ];

  return (
    <div className="container-fluid mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2>Admin Analytics Dashboard</h2>
          <p className="text-muted">
            Overview of your E-Learning Management System.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={fetchAnalytics}
        >
          Refresh Analytics
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="row g-3 mb-4">
        {statCards.map((card, index) => (
          <div className="col-sm-6 col-lg-3" key={index}>
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <p className="text-muted mb-2">{card.title}</p>
                <h2 className={`text-${card.color} fw-bold mb-0`}>
                  {card.value}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Statistics Chart */}
      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="mb-3">Course Approval Statistics</h5>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={courseData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {courseData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Enrollment Summary */}
        <div className="col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="mb-3">Platform Summary</h5>

              <div className="mb-4">
                <p className="text-muted mb-1">
                  Student Accounts
                </p>
                <h3>{analytics.totalStudents}</h3>
              </div>

              <div className="mb-4">
                <p className="text-muted mb-1">
                  Instructor Accounts
                </p>
                <h3>{analytics.totalInstructors}</h3>
              </div>

              <div>
                <p className="text-muted mb-1">
                  Total Course Enrollments
                </p>
                <h3>{analytics.totalEnrollments}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Students */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">Recent Students</h5>
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentActivity.students.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">
                    No students found.
                  </td>
                </tr>
              ) : (
                recentActivity.students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>
                      <span
                        className={`badge ${
                          student.isActive
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                      >
                        {student.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Instructors */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">Recent Instructors</h5>
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentActivity.instructors.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">
                    No instructors found.
                  </td>
                </tr>
              ) : (
                recentActivity.instructors.map((instructor) => (
                  <tr key={instructor._id}>
                    <td>{instructor.name}</td>
                    <td>{instructor.email}</td>
                    <td>
                      <span
                        className={`badge ${
                          instructor.isActive
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                      >
                        {instructor.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Courses */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">Recent Courses</h5>
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Course</th>
                <th>Instructor</th>
                <th>Approval</th>
                <th>Publishing</th>
              </tr>
            </thead>

            <tbody>
              {recentActivity.courses.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">
                    No courses found.
                  </td>
                </tr>
              ) : (
                recentActivity.courses.map((course) => (
                  <tr key={course._id}>
                    <td>{course.title}</td>
                    <td>
                      {course.instructor?.name || "Unknown"}
                    </td>
                    <td>{course.approvalStatus}</td>
                    <td>
                      {course.isPublished
                        ? "Published"
                        : "Unpublished"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Enrollments */}
      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">Recent Enrollments</h5>
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Enrollment Date</th>
              </tr>
            </thead>

            <tbody>
              {recentActivity.enrollments.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">
                    No enrollments found.
                  </td>
                </tr>
              ) : (
                recentActivity.enrollments.map((enrollment) => (
                  <tr key={enrollment._id}>
                    <td>
                      {enrollment.student?.name || "Unknown"}
                    </td>
                    <td>
                      {enrollment.course?.title || "Course Deleted"}
                    </td>
                    <td>
                      {new Date(
                        enrollment.enrolledAt
                      ).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminAnalytics;