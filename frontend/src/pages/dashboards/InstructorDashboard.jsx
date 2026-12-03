
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";


function InstructorDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Instructor Dashboard</h2>
          <p className="text-muted mb-0">
            Welcome, {user?.name}
          </p>
        </div>

        <button
          className="btn btn-outline-danger"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Create Course</h5>
              <p className="text-muted">
                Add a new course to your learning platform.
              </p>

              <Link
                to="/instructor/create-course"
                className="btn btn-primary"
              >
                Create New Course
              </Link>
            </div>

          </div>


        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>My Courses</h5>

              <p className="text-muted">
                View, edit, publish and delete your courses.
              </p>

              <Link
                to="/instructor/my-courses"
                className="btn btn-primary"
              >
                Manage Courses
              </Link>

            </div>

          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Manage Lessons</h5>
              <p className="text-muted">
                Create and manage lessons for your courses.
              </p>

              <Link
                to="/instructor/manage-lessons"
                className="btn btn-primary"
              >
                Manage Lessons
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Quiz Management</h5>

              <p className="card-text text-muted">
                Create quizzes, add questions, manage assessments
                and publish quizzes for students.
              </p>

              <Link
                to="/instructor/manage-quizzes"
                className="btn btn-primary w-100"
              >
                Manage Quizzes
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default InstructorDashboard;
