
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAuth();

  const isStudent = user?.role === "student";
  // console.log("Current User:", user);
  // console.log("Is Student:", isStudent);
  // console.log("Token:", localStorage.getItem("token"));

  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const courseResponse = await API.get(`/courses/${id}`);
        setCourse(courseResponse.data.course);

        // Check enrollment only for logged-in students
        if (isStudent) {
          const enrollmentResponse = await API.get("/enrollments/my");

          const enrolled = enrollmentResponse.data.enrollments.some(
            (item) => item.course?._id === id
          );

          setIsEnrolled(enrolled);
        } else {
          setIsEnrolled(false);
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load course details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [id, isStudent, authLoading]);

  const handleEnrollment = async () => {
    // Visitor must log in first
    if (!isStudent) {
      navigate("/login", {
        state: { from: `/course/${id}` },
      });
      return;
    }

    try {
      setEnrolling(true);
      setError("");
      setMessage("");

      const response = await API.post(`/enrollments/${id}`);

      setIsEnrolled(true);
      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrolling(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="container py-5 text-center">
        Loading course details...
      </div>
    );
  }

  if (error && !course) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>

        <Link to="/courses" className="btn btn-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  if (!course) return null;

  return (
    <div className="container py-5">
      <Link to="/courses" className="btn btn-outline-secondary mb-4">
        ← Back to Courses
      </Link>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="row g-4">
        <div className="col-lg-8">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="img-fluid rounded shadow-sm mb-4 w-100"
              style={{ maxHeight: "380px", objectFit: "cover" }}
            />
          ) : (
            <div
              className="bg-light rounded d-flex justify-content-center align-items-center mb-4"
              style={{ height: "250px" }}
            >
              No Course Image
            </div>
          )}

          <span className="badge bg-primary mb-2">
            {course.category}
          </span>

          <h2>{course.title}</h2>

          <p className="text-muted">{course.description}</p>

          <hr />

          <h5>Course Information</h5>

          <p><strong>Level:</strong> {course.level}</p>

          <p>
            <strong>Duration:</strong>{" "}
            {course.duration || "Not specified"}
          </p>

          <p>
            <strong>Instructor:</strong>{" "}
            {course.instructor?.name || "Instructor"}
          </p>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="mb-3">
                {course.price === 0 ? "Free" : `₹${course.price}`}
              </h4>

              {isEnrolled ? (
                <>
                  <div className="alert alert-success">
                    You are already enrolled in this course.
                  </div>

                  <Link
                    to={`/student/learn/${course._id}`}
                    className="btn btn-success w-100"
                  >
                    Start Learning
                  </Link>
                </>
              ) : (
                <button
                  className="btn btn-primary w-100"
                  onClick={handleEnrollment}
                  disabled={enrolling}
                >
                  {enrolling
                    ? "Enrolling..."
                    : isStudent
                      ? "Enroll Now"
                      : "Login to Enroll"}
                </button>
              )}

              <hr />

              <p className="text-muted small mb-1">
                ✓ Course access after enrollment
              </p>

              <p className="text-muted small mb-1">
                ✓ Track your learning progress
              </p>

              <p className="text-muted small mb-0">
                ✓ Learn at your own pace
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
