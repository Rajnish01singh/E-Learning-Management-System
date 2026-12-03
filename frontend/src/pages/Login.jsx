
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    try {
      setLoading(true);
      await login(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center py-5 px-3">
  <div className="card border-0 shadow-sm rounded-4 w-100" style={{ maxWidth: "440px" }}>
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
        <h2 className="fw-bold text-dark mb-1">Welcome Back</h2>
        <p className="text-muted small mb-0">
          Sign in to access your learning dashboard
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

      {/* Login Form */}
      <form onSubmit={handleSubmit}>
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

        <div className="mb-4">
          {/* <div className="d-flex justify-content-between align-items-center mb-1"> */}
            <label className="form-label fw-medium text-dark small ">
              Password
            </label>
            {/* <Link to="#" className="text-decoration-none small fw-medium">
              Forgot password?
            </Link> */}
          {/* </div> */}
          <input
            type="password"
            name="password"
            className="form-control form-control-lg fs-6 rounded-3"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-lg w-100 fs-6 fw-medium rounded-3 py-2 shadow-sm"
          disabled={loading}
        >
          {loading ? (
            <span className="d-inline-flex align-items-center gap-2">
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              Signing In...
            </span>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      {/* Footer Link */}
      <div className="text-center mt-4 pt-3 border-top">
        <p className="text-muted small mb-0">
          Don't have an account?{" "}
          <Link to="/register" className="text-primary fw-semibold text-decoration-none">
            Create an account
          </Link>
        </p>
      </div>

    </div>
  </div>
</div>

  );
}

export default Login;
