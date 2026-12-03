
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";

function MyLearning() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyLearning = async () => {
      try {
        const response = await API.get("/enrollments/my");
        setEnrollments(response.data.enrollments || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your courses"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyLearning();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        Loading your courses...
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h2>My Learning</h2>
        <p className="text-muted">
          Continue learning from the courses you have enrolled in.
        </p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Enrolled Courses</h6>
              <h3>{enrollments.length}</h3>
            </div>
          </div>
        </div>
      </div>

      {enrollments.length === 0 ? (
        <div className="alert alert-info">
          You haven't enrolled in any courses yet.
          <div className="mt-3">
            <Link to="/student/courses" className="btn btn-primary">
              Explore Courses
            </Link>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {enrollments.map((enrollment) => {
            const course = enrollment.course;

            if (!course) return null;

            return (
              <div className="col-md-6 col-lg-4" key={enrollment._id}>
                <div className="card shadow-sm h-100">
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="card-img-top"
                      style={{
                        height: "190px",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div
                      className="bg-light d-flex justify-content-center align-items-center"
                      style={{ height: "190px" }}
                    >
                      No Course Image
                    </div>
                  )}

                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-primary align-self-start mb-2">
                      {course.category}
                    </span>

                    <h5 className="card-title">{course.title}</h5>

                    <p className="text-muted small">
                      {course.description}
                    </p>

                    <div className="mb-2">
                      <strong>Progress:</strong> {enrollment.progress}%
                    </div>

                    <div className="progress mb-3" style={{ height: "8px" }}>
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{ width: `${enrollment.progress}%` }}
                        aria-valuenow={enrollment.progress}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      />
                    </div>

                    <p className="small text-muted">
                      Status: {enrollment.status}
                    </p>

                    <div className="mt-auto d-grid gap-2">
                      <Link
                        to={`/student/learn/${course._id}`}
                        className="btn btn-success"
                      >
                        Start Learning
                      </Link>

                      <Link
                        to={`/student/course/${course._id}/quizzes`}
                        className="btn btn-primary"
                      >
                        <i className="bi bi-patch-question me-2"></i>
                        View Quizzes
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyLearning;
