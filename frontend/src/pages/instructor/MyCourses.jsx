
import { useEffect, useState } from "react";
import API from "../../services/api";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    price: 0,
    thumbnail: "",
    duration: "",
    level: "Beginner",
  });

  // Fetch instructor courses
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/courses/my");
      setCourses(response.data.courses || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load courses"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Open edit form
  const handleEdit = (course) => {
    setSelectedCourse(course);

    setFormData({
      title: course.title || "",
      description: course.description || "",
      category: course.category || "",
      price: course.price ?? 0,
      thumbnail: course.thumbnail || "",
      duration: course.duration || "",
      level: course.level || "Beginner",
    });

    setError("");
    setMessage("");
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  // Update course
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await API.put(
        `/courses/${selectedCourse._id}`,
        formData
      );

      setCourses((prev) =>
        prev.map((course) =>
          course._id === selectedCourse._id
            ? response.data.course
            : course
        )
      );

      setSelectedCourse(null);
      setMessage("Course updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update course"
      );
    } finally {
      setSaving(false);
    }
  };

  // Publish / Unpublish course
  const handlePublish = async (course) => {
    try {
      setError("");
      setMessage("");

      const newStatus = !course.isPublished;

      const response = await API.put(
        `/courses/${course._id}`,
        { isPublished: newStatus }
      );

      setCourses((prev) =>
        prev.map((item) =>
          item._id === course._id
            ? response.data.course
            : item
        )
      );

      setMessage(
        newStatus
          ? "Course published successfully!"
          : "Course unpublished successfully!"
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to change course status"
      );
    }
  };

  // Delete course
  const handleDelete = async (courseId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setMessage("");

      await API.delete(`/courses/${courseId}`);

      setCourses((prev) =>
        prev.filter((course) => course._id !== courseId)
      );

      setMessage("Course deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete course"
      );
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        Loading your courses...
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>My Courses</h2>
          <p className="text-muted">
            Manage your created courses
          </p>
        </div>

        <button
          className="btn btn-outline-primary"
          onClick={fetchCourses}
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {message && (
        <div className="alert alert-success">
          {message}
        </div>
      )}

      {/* Course Statistics */}

      {/* Course Statistics */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-muted">Total Courses</h6>
              <h3>{courses.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-muted">Pending Approval</h6>
              <h3 className="text-warning">
                {courses.filter((c) => c.approvalStatus === "pending").length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-muted">Approved</h6>
              <h3 className="text-success">
                {courses.filter((c) => c.approvalStatus === "approved").length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="text-muted">Rejected</h6>
              <h3 className="text-danger">
                {courses.filter((c) => c.approvalStatus === "rejected").length}
              </h3>
            </div>
          </div>
        </div>
      </div>


      {/* Course List */}
      {courses.length === 0 ? (
        <div className="alert alert-info">
          You have not created any courses yet.
        </div>
      ) : (
        <div className="row g-4">
          {courses.map((course) => (
            <div className="col-md-6 col-lg-4" key={course._id}>
              <div className="card shadow-sm h-100">

                {course.thumbnail && (
                  <img
                    src={course.thumbnail}
                    className="card-img-top"
                    alt={course.title}
                    style={{
                      height: "180px",
                      objectFit: "cover",
                    }}
                  />
                )}

                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <h5 className="card-title">
                      {course.title}
                    </h5>

                    <div className="d-flex gap-2 flex-wrap">
                      <span
                        className={`badge ${course.approvalStatus === "approved"
                          ? "bg-success"
                          : course.approvalStatus === "rejected"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                          }`}
                      >
                        {course.approvalStatus === "approved"
                          ? "Approved"
                          : course.approvalStatus === "rejected"
                            ? "Rejected"
                            : "Pending Approval"}
                      </span>

                      {course.approvalStatus === "approved" && (
                        <span className={`badge ${course.isPublished ? "bg-primary" : "bg-secondary"}`}>
                          {course.isPublished ? "Published" : "Unpublished"}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-muted small">
                    {course.category} | {course.level}
                  </p>

                  <p className="card-text">
                    {course.description}
                  </p>

                  <p className="mb-1">
                    <strong>Price:</strong>{" "}
                    {course.price === 0
                      ? "Free"
                      : `₹${course.price}`}
                  </p>

                  <p className="mb-3">
                    <strong>Duration:</strong> {course.duration}
                  </p>

                  <div className="d-flex flex-wrap gap-2">
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleEdit(course)}
                    >
                      Edit
                    </button>

                    {course.approvalStatus === "approved" ? (
                      <button
                        className={`btn ${course.isPublished ? "btn-warning" : "btn-success"}`}
                        onClick={() => handlePublish(course)}
                      >
                        {course.isPublished ? "Unpublish" : "Publish"}
                      </button>
                    ) : (
                      <button className="btn btn-secondary" disabled>
                        {course.approvalStatus === "rejected"
                          ? "Course Rejected"
                          : "Waiting for Approval"}
                      </button>
                    )}

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(course._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Course Modal */}
      {selectedCourse && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Edit Course</h5>

                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedCourse(null)}
                />
              </div>

              <form onSubmit={handleUpdate}>
                <div className="modal-body">

                  <div className="mb-3">
                    <label className="form-label">
                      Course Title
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Description
                    </label>

                    <textarea
                      className="form-control"
                      name="description"
                      rows="3"
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Category
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Level
                      </label>

                      <select
                        className="form-select"
                        name="level"
                        value={formData.level}
                        onChange={handleChange}
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Price (₹)
                      </label>

                      <input
                        type="number"
                        className="form-control"
                        name="price"
                        min="0"
                        value={formData.price}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Duration
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Thumbnail URL
                    </label>

                    <input
                      type="url"
                      className="form-control"
                      name="thumbnail"
                      value={formData.thumbnail}
                      onChange={handleChange}
                    />
                  </div>

                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSelectedCourse(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyCourses;
