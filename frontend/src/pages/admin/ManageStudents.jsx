
import { useEffect, useState } from "react";
import API from "../../services/api";

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [resetLoading, setResetLoading] = useState(false);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/students");
      setStudents(response.data.students);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Activate / Deactivate student
  const handleStatusChange = async (student) => {
    try {
      const newStatus = !student.isActive;

      const response = await API.put(
        `/admin/students/${student._id}/status`,
        { isActive: newStatus }
      );

      setMessage(response.data.message);

      setStudents((prev) =>
        prev.map((item) =>
          item._id === student._id
            ? { ...item, isActive: newStatus }
            : item
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update student");
    }
  };

  // Delete student
  const handleDelete = async (student) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${student.name}?`
    );

    if (!confirmDelete) return;

    try {
      const response = await API.delete(`/admin/students/${student._id}`);

      setMessage(response.data.message);

      setStudents((prev) =>
        prev.filter((item) => item._id !== student._id)
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete student");
    }
  };

  // Open password reset form
  const handleOpenReset = (student) => {
    setSelectedStudent(student);
    setNewPassword("");
    setError("");
    setMessage("");
  };

  // Reset student password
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
        `/admin/students/${selectedStudent._id}/reset-password`,
        { newPassword }
      );

      setMessage(response.data.message);
      setSelectedStudent(null);
      setNewPassword("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to reset student password"
      );
    } finally {
      setResetLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h4>Loading students...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Manage Students</h2>
          <p className="text-muted">
            View, activate, deactivate, reset passwords and delete student accounts.
          </p>
        </div>

        <button className="btn btn-primary" onClick={fetchStudents}>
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
      {selectedStudent && (
        <div className="card shadow-sm mb-4 border-primary">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Reset Student Password</h5>
          </div>

          <div className="card-body">
            <p>
              Student: <strong>{selectedStudent.name}</strong>
              <br />
              Email: {selectedStudent.email}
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
                  setSelectedStudent(null);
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
            Registered Students ({students.length})
          </h5>
        </div>

        <div className="card-body">
          {students.length === 0 ? (
            <p className="text-center text-muted mb-0">
              No students registered yet.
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
                  {students.map((student, index) => (
                    <tr key={student._id}>
                      <td>{index + 1}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>

                      <td>
                        <span
                          className={`badge ${
                            student.isActive ? "bg-success" : "bg-danger"
                          }`}
                        >
                          {student.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td>
                        <div className="d-flex gap-2 flex-wrap">
                          <button
                            className={`btn btn-sm ${
                              student.isActive
                                ? "btn-warning"
                                : "btn-success"
                            }`}
                            onClick={() => handleStatusChange(student)}
                          >
                            {student.isActive ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handleOpenReset(student)}
                          >
                            Reset Password
                          </button>

                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(student)}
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

export default ManageStudents;
