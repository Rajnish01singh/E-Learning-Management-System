
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";

function StudentQuizzes() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQuizzes();
  }, [courseId]);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        `/quizzes/course/${courseId}`
      );

      setQuizzes(response.data.quizzes || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load quizzes"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h5>Loading quizzes...</h5>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Course Quizzes</h2>

        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/student/my-learning")}
        >
          Back to My Learning
        </button>
      </div>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {!error && quizzes.length === 0 && (
        <div className="alert alert-info">
          No published quizzes are available for this course yet.
        </div>
      )}

      <div className="row">
        {quizzes.map((quiz) => (
          <div
            className="col-md-6 col-lg-4 mb-4"
            key={quiz._id}
          >
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <span className="badge bg-success mb-3">
                  Published
                </span>

                <h5 className="card-title">{quiz.title}</h5>

                <p className="text-muted">
                  {quiz.description || "No description available"}
                </p>

                <hr />

                <p>
                  <strong>Duration:</strong>{" "}
                  {quiz.duration} minutes
                </p>

                <p>
                  <strong>Total Marks:</strong>{" "}
                  {quiz.totalMarks}
                </p>

                <p>
                  <strong>Questions:</strong>{" "}
                  {quiz.questions?.length || 0}
                </p>

                <button
                  className="btn btn-primary w-100 mt-2"
                  onClick={() =>
                    navigate(`/student/quiz/${quiz._id}`)
                  }
                >
                  Start Quiz
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentQuizzes;
