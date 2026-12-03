import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

function StudentDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        
        {/* Top Header Card */}
        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body p-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div className="d-flex align-items-center gap-3">
              {/* Professional SVG Avatar/Badge */}
              <div
                className="bg-primary bg-opacity-10 text-primary rounded-3 d-flex align-items-center justify-content-center"
                style={{ width: "56px", height: "56px" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <span className="badge bg-primary bg-opacity-10 text-primary mb-1">
                  Student Portal
                </span>
                <h2 className="fw-bold mb-0 text-dark">
                  Welcome back, {user?.name || "Student"}!
                </h2>
                <p className="text-muted small mb-0">
                  Track your learning analytics and continue your courses.
                </p>
              </div>
            </div>

            <div>
              <button
                className="btn btn-outline-danger px-4 fw-medium"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Quick Analytics / KPI Row */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-3 d-flex align-items-center justify-content-between">
                <div>
                  <p className="text-muted small mb-1 fw-medium">Enrolled Courses</p>
                  <h4 className="fw-bold mb-0 text-dark">4</h4>
                </div>
                <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-3">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-3 d-flex align-items-center justify-content-between">
                <div>
                  <p className="text-muted small mb-1 fw-medium">Completed Lessons</p>
                  <h4 className="fw-bold mb-0 text-success">18</h4>
                </div>
                <div className="bg-success bg-opacity-10 text-success p-3 rounded-3">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-3 d-flex align-items-center justify-content-between">
                <div>
                  <p className="text-muted small mb-1 fw-medium">Overall Progress</p>
                  <h4 className="fw-bold mb-0 text-info">65%</h4>
                </div>
                <div className="bg-info bg-opacity-10 text-info p-3 rounded-3">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Action Section */}
        <div className="mb-3">
          <h5 className="fw-bold text-dark mb-1">Learning Workspace</h5>
          <p className="text-muted small">
            Explore new courses or pick up right where you left off.
          </p>
        </div>

        <div className="row g-4">
          {/* Card 1: Browse Courses */}
          <div className="col-md-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4 d-flex flex-column justify-content-between">
                <div>
                  <div
                    className="bg-primary text-white rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "44px", height: "44px" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </div>
                  <h5 className="fw-bold text-dark">Browse Courses</h5>
                  <p className="text-muted">
                    Explore our catalog of available courses, discover new skills, and enroll in topics tailored to your goals.
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to="/student/courses"
                    className="btn btn-primary px-4 fw-medium"
                  >
                    Explore Courses &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: My Learning */}
          <div className="col-md-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4 d-flex flex-column justify-content-between">
                <div>
                  <div
                    className="bg-success text-white rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "44px", height: "44px" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                  <h5 className="fw-bold text-dark">My Learning</h5>
                  <p className="text-muted">
                    Track your course completion metrics, review assignments, and continue your active studies seamlessly.
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to="/student/my-learning"
                    className="btn btn-success px-4 fw-medium"
                  >
                    Continue Learning &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;
