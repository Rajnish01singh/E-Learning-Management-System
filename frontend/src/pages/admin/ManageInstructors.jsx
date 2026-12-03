
import { useEffect, useState } from "react";
import API from "../../services/api";

function ManageInstructors() {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [resetLoading, setResetLoading] = useState(false);

  // Fetch all instructors
  const fetchInstructors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/instructors");
      setInstructors(response.data.instructors);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to fetch instructors"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstructors();
  }, []);

  // Activate / Deactivate instructor
  const handleStatusChange = async (instructor) => {
    try {
      const newStatus = !instructor.isActive;

      const response = await API.put(
        `/admin/instructors/${instructor._id}/status`,
        { isActive: newStatus }
      );

      setMessage(response.data.message);

      setInstructors((prev) =>
        prev.map((item) =>
          item._id === instructor._id
            ? { ...item, isActive: newStatus }
            : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update instructor"
      );
    }
  };

  // Delete instructor
  const handleDelete = async (instructor) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${instructor.name}?`
    );

    if (!confirmDelete) return;

    try {
      const response = await API.delete(
        `/admin/instructors/${instructor._id}`
      );

      setMessage(response.data.message);

      setInstructors((prev) =>
        prev.filter((item) => item._id !== instructor._id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete instructor"
      );
    }
  };

  // Open password reset form
  const handleOpenReset = (instructor) => {
    setSelectedInstructor(instructor);
    setNewPassword("");
    setError("");
    setMessage("");
  };

  // Reset instructor password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setResetLoading(true);
      setError("");

      const response = await API.put(
        `/admin/instructors/${selectedInstructor._id}/reset-password`,
        { newPassword }
      );

      setMessage(response.data.message);
      setSelectedInstructor(null);
      setNewPassword("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to reset instructor password"
      );
    } finally {
      setResetLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h4>Loading instructors...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Manage Instructors</h2>
          <p className="text-muted">
            View, activate, deactivate, reset passwords and delete instructor accounts.
          </p>
        </div>

        <button className="btn btn-primary" onClick={fetchInstructors}>
          Refresh
        </button>
      </div>

      {message && (
        <div className="alert alert-success alert-dismissible">
          {message}
          <button
            className="btn-close"
            onClick={() => setMessage("")}
          ></button>
        </div>
      )}

      {error && (
        <div className="alert alert-danger alert-dismissible">
          {error}
          <button
            className="btn-close"
            onClick={() => setError("")}
          ></button>
        </div>
      )}

      {/* Password Reset Form */}
      {selectedInstructor && (
        <div className="card shadow-sm mb-4 border-primary">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Reset Instructor Password</h5>
          </div>

          <div className="card-body">
            <p>
              Instructor: <strong>{selectedInstructor.name}</strong>
              <br />
              Email: {selectedInstructor.email}
            </p>

            <form onSubmit={handleResetPassword}>
              <div className="mb-3">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength="6"
                  required
                />
                <small className="text-muted">
                  Minimum 6 characters.
                </small>
              </div>

              <button
                type="submit"
                className="btn btn-primary me-2"
                disabled={resetLoading}
              >
                {resetLoading ? "Resetting..." : "Reset Password"}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setSelectedInstructor(null);
                  setNewPassword("");
                  setError("");
                }}
                disabled={resetLoading}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">
            Registered Instructors ({instructors.length})
          </h5>
        </div>

        <div className="card-body">
          {instructors.length === 0 ? (
            <p className="text-center text-muted mb-0">
              No instructors registered yet.
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {instructors.map((instructor, index) => (
                    <tr key={instructor._id}>
                      <td>{index + 1}</td>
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

                      <td>
                        <div className="d-flex gap-2 flex-wrap">
                          <button
                            className={`btn btn-sm ${
                              instructor.isActive
                                ? "btn-warning"
                                : "btn-success"
                            }`}
                            onClick={() =>
                              handleStatusChange(instructor)
                            }
                          >
                            {instructor.isActive
                              ? "Deactivate"
                              : "Activate"}
                          </button>

                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handleOpenReset(instructor)}
                          >
                            Reset Password
                          </button>

                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(instructor)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageInstructors;
