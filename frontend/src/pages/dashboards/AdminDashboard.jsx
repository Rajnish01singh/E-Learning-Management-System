
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">
            Welcome, {user?.name}!
          </h2>
          <p className="text-muted mb-0">
            Admin Dashboard - Control Panel
          </p>
        </div>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>

      <hr />

      {/* Administration Section */}
      <h4 className="fw-bold mb-3">Administration</h4>

      <p className="text-muted">
        Manage students, instructors and courses from one place.
      </p>

      <div className="row g-4 mt-2">

        {/* Course Approval */}
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm h-100 border-0">
            <div className="card-body p-4">
              <h1>📚</h1>
              <h5 className="fw-bold mt-3">
                Course Approvals
              </h5>
              <p className="text-muted">
                Review instructor courses and approve or reject submissions.
              </p>

              <Link
                to="/admin/course-approvals"
                className="btn btn-primary w-100"
              >
                Manage Course Approvals
              </Link>
            </div>
          </div>
        </div>

        {/* Student Management */}
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm h-100 border-0">
            <div className="card-body p-4">
              <h1>🎓</h1>
              <h5 className="fw-bold mt-3">
                Student Management
              </h5>
              <p className="text-muted">
                Manage student accounts and learning activities.
              </p>

              <Link
                to="/admin/students"
                className="btn btn-primary w-100"
              >
                Manage Students
              </Link>
            </div>
          </div>
        </div>

        {/* Instructor Management */}
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm h-100 border-0">
            <div className="card-body p-4">
              <h1>👨‍🏫</h1>
              <h5 className="fw-bold mt-3">
                Instructor Management
              </h5>
              <p className="text-muted">
                Manage instructor accounts and activities.
              </p>

              <Link
                to="/admin/instructors"
                className="btn btn-primary w-100"
              >
                Manage Instructors
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h1>📊</h1>
              <h5 className="card-title">Dashboard Analytics</h5>

              <p className="card-text text-muted">
                View LMS statistics, course approvals and recent activity.
              </p>

              <Link
                to="/admin/analytics"
                className="btn btn-primary w-100"
              >
                View Analytics
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
