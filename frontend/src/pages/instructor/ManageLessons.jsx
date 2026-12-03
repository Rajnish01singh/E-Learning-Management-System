
import { useEffect, useState } from "react";
import API from "../../services/api";

function ManageLessons() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const initialForm = {
    title: "",
    description: "",
    videoUrl: "",
    content: "",
    order: 1,
    duration: "",
  };

  const [formData, setFormData] = useState(initialForm);

  // Fetch instructor courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await API.get("/courses/my");
        setCourses(response.data.courses || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load courses");
      }
    };

    fetchCourses();
  }, []);

  // Fetch lessons of selected course
  const fetchLessons = async (courseId) => {
    if (!courseId) {
      setLessons([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        `/lessons/course/${courseId}`
      );

      setLessons(response.data.lessons || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load lessons");
    } finally {
      setLoading(false);
    }
  };

  const handleCourseChange = (e) => {
    const courseId = e.target.value;

    setSelectedCourse(courseId);
    setEditingId(null);
    setFormData(initialForm);
    setMessage("");
    setError("");

    fetchLessons(courseId);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update lesson
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCourse) {
      setError("Please select a course");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const payload = {
        ...formData,
        order: Number(formData.order),
      };

      if (editingId) {
        const response = await API.put(
          `/lessons/${editingId}`,
          payload
        );

        setMessage(response.data.message);
      } else {
        const response = await API.post(
          `/lessons/course/${selectedCourse}`,
          payload
        );

        setMessage(response.data.message);
      }

      setFormData(initialForm);
      setEditingId(null);

      await fetchLessons(selectedCourse);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save lesson");
    } finally {
      setSaving(false);
    }
  };

  // Edit lesson
  const handleEdit = (lesson) => {
    setEditingId(lesson._id);

    setFormData({
      title: lesson.title || "",
      description: lesson.description || "",
      videoUrl: lesson.videoUrl || "",
      content: lesson.content || "",
      order: lesson.order || 1,
      duration: lesson.duration || "",
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete lesson
  const handleDelete = async (lessonId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this lesson?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const response = await API.delete(`/lessons/${lessonId}`);

      setMessage(response.data.message);

      await fetchLessons(selectedCourse);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete lesson");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
    setMessage("");
  };

  return (
    <div className="container py-4">
      <h2 className="mb-2">Manage Course Lessons</h2>

      <p className="text-muted mb-4">
        Add, edit and manage lessons for your courses.
      </p>

      {message && (
        <div className="alert alert-success">{message}</div>
      )}

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {/* Course Selection */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <label className="form-label fw-bold">
            Select Course
          </label>

          <select
            className="form-select"
            value={selectedCourse}
            onChange={handleCourseChange}
          >
            <option value="">-- Select a Course --</option>

            {courses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedCourse && (
        <>
          {/* Lesson Form */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="mb-3">
                {editingId ? "Edit Lesson" : "Add New Lesson"}
              </h5>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Lesson Title</label>

                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>

                  <textarea
                    name="description"
                    className="form-control"
                    rows="2"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Video URL</label>

                  <input
                    type="url"
                    name="videoUrl"
                    className="form-control"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={formData.videoUrl}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Study Material</label>

                  <textarea
                    name="content"
                    className="form-control"
                    rows="4"
                    placeholder="Enter lesson notes or study material..."
                    value={formData.content}
                    onChange={handleChange}
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Lesson Order</label>

                    <input
                      type="number"
                      name="order"
                      className="form-control"
                      min="1"
                      value={formData.order}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Duration</label>

                    <input
                      type="text"
                      name="duration"
                      className="form-control"
                      placeholder="15 minutes"
                      value={formData.duration}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Lesson"
                    : "Add Lesson"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* Lessons List */}
          <h4 className="mb-3">Course Lessons</h4>

          {loading ? (
            <p>Loading lessons...</p>
          ) : lessons.length === 0 ? (
            <div className="alert alert-info">
              No lessons added to this course yet.
            </div>
          ) : (
            lessons.map((lesson) => (
              <div className="card shadow-sm mb-3" key={lesson._id}>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                    <div>
                      <span className="badge bg-primary mb-2">
                        Lesson {lesson.order}
                      </span>

                      <h5>{lesson.title}</h5>

                      <p className="text-muted mb-1">
                        {lesson.description}
                      </p>

                      <small className="text-muted">
                        Duration: {lesson.duration || "Not specified"}
                      </small>
                    </div>

                    <div>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(lesson)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(lesson._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

export default ManageLessons;
