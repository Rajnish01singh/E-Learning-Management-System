
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await API.get("/courses/published");
        setCourses(response.data.courses || []);
      } catch (error) {
        console.error("Failed to load courses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span className="badge bg-primary mb-3">
                Welcome to Our Learning Platform
              </span>

              <h1 className="display-4 fw-bold">
                Learn Anytime, Anywhere
              </h1>

              <p className="lead text-light mt-3">
                Upgrade your skills with expert-led courses.
                Learn at your own pace and achieve your career goals.
              </p>

              <Link to="/courses" className="btn btn-primary btn-lg mt-3 me-2">
                Browse Courses
              </Link>

              <Link to="/register" className="btn btn-outline-light btn-lg mt-3">
                Get Started
              </Link>
            </div>

            <div className="col-lg-5 text-center mt-4 mt-lg-0">
              <div className="bg-primary rounded-4 p-5">
                <h2 className="display-1">🎓</h2>
                <h3 className="fw-bold">Learn. Grow. Succeed.</h3>
                <p className="mb-0">
                  Your journey to knowledge starts here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="container py-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold">Explore Popular Courses</h2>
          <p className="text-muted">
            Discover courses designed to help you build new skills.
          </p>
        </div>

        {loading ? (
          <p className="text-center">Loading courses...</p>
        ) : courses.length === 0 ? (
          <p className="text-center text-muted">
            No published courses available right now.
          </p>
        ) : (
          <div className="row g-4">
            {courses.slice(0, 3).map((course) => (
              <div className="col-md-6 col-lg-4" key={course._id}>
                <div className="card h-100 shadow-sm">
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      className="card-img-top"
                      alt={course.title}
                      style={{ height: "190px", objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      className="bg-light d-flex align-items-center justify-content-center"
                      style={{ height: "190px" }}
                    >
                      <span className="display-3">📚</span>
                    </div>
                  )}

                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-primary align-self-start mb-2">
                      {course.category}
                    </span>

                    <h5 className="card-title fw-bold">
                      {course.title}
                    </h5>

                    <p className="card-text text-muted">
                      {course.description?.slice(0, 100)}
                      {course.description?.length > 100 ? "..." : ""}
                    </p>

                    <div className="mt-auto">
                      <p className="mb-2">
                        <strong>Level:</strong> {course.level}
                      </p>

                      <Link
                        to={`/course/${course._id}`}
                        className="btn btn-outline-primary w-100"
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

        <div className="text-center mt-4">
          <Link to="/courses" className="btn btn-primary">
            View All Courses
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Why Choose Our LMS?</h2>
            <p className="text-muted">
              Everything you need for a better learning experience.
            </p>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 p-4">
                <h1>📖</h1>
                <h5 className="fw-bold">Quality Courses</h5>
                <p className="text-muted mb-0">
                  Learn from structured courses created by instructors.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 p-4">
                <h1>⏰</h1>
                <h5 className="fw-bold">Learn at Your Pace</h5>
                <p className="text-muted mb-0">
                  Access your lessons and study whenever you want.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 p-4">
                <h1>🏆</h1>
                <h5 className="fw-bold">Earn Certificates</h5>
                <p className="text-muted mb-0">
                  Complete courses and earn certificates of completion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold">Start Your Learning Journey Today!</h2>
          <p className="lead">
            Join our learning community and build your future.
          </p>
          <Link to="/register" className="btn btn-light btn-lg mt-2">
            Create Your Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">
          © {new Date().getFullYear()} E-Learning Management System. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;
