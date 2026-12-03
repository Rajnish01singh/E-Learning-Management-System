
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";

function BrowseCourses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await API.get("/courses/published");
        setCourses(response.data.courses || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load courses"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const categories = [
    "All",
    ...new Set(courses.map((course) => course.category)),
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="container py-5 text-center">
        Loading courses...
      </div>
    );
  }

  return (
    <div className="container py-4">

      <div className="mb-4">
        <h2>Explore Courses</h2>
        <p className="text-muted">
          Discover courses and start learning today.
        </p>
      </div>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {/* Search and Filter */}
      <div className="row mb-4">
        <div className="col-md-8 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search courses by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Course Count */}
      <p className="text-muted">
        Showing {filteredCourses.length} courses
      </p>

      {/* Course Cards */}
      {filteredCourses.length === 0 ? (
        <div className="alert alert-info">
          No courses found.
        </div>
      ) : (
        <div className="row g-4">
          {filteredCourses.map((course) => (
            <div
              className="col-md-6 col-lg-4"
              key={course._id}
            >
              <div className="card shadow-sm h-100">

                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    className="card-img-top"
                    alt={course.title}
                    style={{
                      height: "190px",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    className="bg-light d-flex align-items-center justify-content-center"
                    style={{ height: "190px" }}
                  >
                    <span className="text-muted">
                      No Course Image
                    </span>
                  </div>
                )}

                <div className="card-body d-flex flex-column">

                  <span className="badge bg-primary align-self-start mb-2">
                    {course.category}
                  </span>

                  <h5 className="card-title">
                    {course.title}
                  </h5>

                  <p className="text-muted small">
                    {course.description}
                  </p>

                  <p className="mb-1">
                    <strong>Level:</strong> {course.level}
                  </p>

                  <p className="mb-3">
                    <strong>Duration:</strong> {course.duration}
                  </p>

                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <strong>
                        {course.price === 0
                          ? "Free"
                          : `₹${course.price}`}
                      </strong>

                      <small className="text-muted">
                        By {course.instructor?.name || "Instructor"}
                      </small>
                    </div>

                    <Link
                      to={`/course/${course._id}`}
                      className="btn btn-primary w-100"
                    >
                      View Course
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BrowseCourses;
