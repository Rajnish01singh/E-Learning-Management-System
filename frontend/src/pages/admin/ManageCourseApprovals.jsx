
import { useEffect, useState } from "react";
import API from "../../services/api";

function ManageCourseApprovals() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchPendingCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/courses/pending");
      setCourses(response.data.courses || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load pending courses"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingCourses();
  }, []);

  const handleApproval = async (courseId, action) => {
    const actionText = action === "approve" ? "approve" : "reject";

    if (!window.confirm(`Are you sure you want to ${actionText} this course?`)) {
      return;
    }

    try {
      setError("");
      setMessage("");

      const response = await API.put(
        `/admin/courses/${courseId}/${action}`
      );

      setMessage(response.data.message);

      // Refresh pending courses
      await fetchPendingCourses();
    } catch (err) {
      setError(
        err.response?.data?.message || `Failed to ${actionText} course`
      );
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Course Approval Management</h2>
          <p className="text-muted mb-0">
            Review instructor courses and manage approval requests.
          </p>
        </div>

        <button
          className="btn btn-outline-primary"
          onClick={fetchPendingCourses}
        >
          Refresh
        </button>
      </div>

      {message && (
        <div className="alert alert-success">
          {message}
        </div>
      )}

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary"></div>
          <p className="mt-2">Loading pending courses...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="alert alert-info text-center">
          No pending courses available.
        </div>
      ) : (
        <div className="row g-4">
          {courses.map((course) => (
            <div className="col-md-6 col-lg-4" key={course._id}>
              <div className="card h-100 shadow-sm">
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    className="card-img-top"
                    alt={course.title}
                    style={{ height: "190px", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    className="bg-light d-flex align-items-center justify-content-center"
                    style={{ height: "190px" }}
                  >
                    <span className="display-3">📚</span>
                  </div>
                )}

                <div className="card-body">
                  <span className="badge bg-warning text-dark mb-2">
                    Pending Approval
                  </span>

                  <h5 className="fw-bold">{course.title}</h5>

                  <p className="text-muted">
                    {course.description}
                  </p>

                  <hr />

                  <p className="mb-1">
                    <strong>Category:</strong> {course.category}
                  </p>

                  <p className="mb-1">
                    <strong>Instructor:</strong>{" "}
                    {course.instructor?.name || "Unknown"}
                  </p>

                  <p className="mb-1">
                    <strong>Email:</strong>{" "}
                    {course.instructor?.email || "N/A"}
                  </p>

                  <p className="mb-1">
                    <strong>Level:</strong> {course.level}
                  </p>

                  <p className="mb-3">
                    <strong>Price:</strong> ₹{course.price}
                  </p>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-success flex-fill"
                      onClick={() =>
                        handleApproval(course._id, "approve")
                      }
                    >
                      Approve
                    </button>

                    <button
                      className="btn btn-danger flex-fill"
                      onClick={() =>
                        handleApproval(course._id, "reject")
                      }
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageCourseApprovals;
