
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      await register(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center py-5 px-3">
      <div className="card border-0 shadow-sm rounded-4 w-100" style={{ maxWidth: "460px" }}>
        <div className="card-body p-4 p-md-5">

          {/* Brand / Icon Header */}
          <div className="text-center mb-4">
            <div
              className="bg-primary bg-opacity-10 text-primary rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
              style={{ width: "54px", height: "54px" }}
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
            <h2 className="fw-bold text-dark mb-1">Create Account</h2>
            <p className="text-muted small mb-0">
              Join our E-Learning platform to get started
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="alert alert-danger border-0 rounded-3 py-2 px-3 small d-flex align-items-center gap-2 mb-4" role="alert">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium text-dark small">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                className="form-control form-control-lg fs-6 rounded-3"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-medium text-dark small">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                className="form-control form-control-lg fs-6 rounded-3"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-medium text-dark small">
                Password
              </label>
              <input
                type="password"
                name="password"
                className="form-control form-control-lg fs-6 rounded-3"
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
              />
              <div className="form-text small text-muted">
                Must be at least 6 characters long.
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-medium text-dark small">
                Register As
              </label>
              <select
                name="role"
                className="form-select form-select-lg fs-6 rounded-3"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="student">Student — Learn & Track Progress</option>
                <option value="instructor">Instructor — Create & Manage Courses</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 fs-6 fw-medium rounded-3 py-2 shadow-sm"
              disabled={loading}
            >
              {loading ? (
                <span className="d-inline-flex align-items-center gap-2">
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  Creating Account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-4 pt-3 border-top">
            <p className="text-muted small mb-0">
              Already have an account?{" "}
              <Link to="/login" className="text-primary fw-semibold text-decoration-none">
                Sign in
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>

  );
}

export default Register;
