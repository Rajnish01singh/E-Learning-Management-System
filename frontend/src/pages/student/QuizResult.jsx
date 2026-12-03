
import { Link, useLocation, Navigate } from "react-router-dom";

function QuizResult() {
  const location = useLocation();
  const result = location.state?.result;

  // Redirect if result data is not available
  if (!result) {
    return <Navigate to="/student/my-learning" replace />;
  }

  const percentage = Number(result.percentage || 0);
  const passed = percentage >= 40;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow border-0">
            <div className="card-body text-center p-4 p-md-5">

              <div className="mb-3">
                {passed ? (
                  <div className="text-success display-1">🎉</div>
                ) : (
                  <div className="text-warning display-1">📚</div>
                )}
              </div>

              <h2 className="mb-2">Quiz Result</h2>

              <h5 className="text-muted mb-4">
                {result.quizTitle}
              </h5>

              <h1 className={passed ? "text-success" : "text-danger"}>
                {result.score} / {result.totalMarks}
              </h1>

              <h3 className="mb-3">
                {percentage.toFixed(2)}%
              </h3>

              <span
                className={`badge fs-6 mb-4 ${
                  passed ? "bg-success" : "bg-danger"
                }`}
              >
                {passed ? "Good Performance" : "Keep Practicing"}
              </span>

              <div className="progress mb-4" style={{ height: "12px" }}>
                <div
                  className={`progress-bar ${
                    passed ? "bg-success" : "bg-danger"
                  }`}
                  role="progressbar"
                  style={{
                    width: `${Math.min(100, Math.max(0, percentage))}%`,
                  }}
                />
              </div>

              <div className="text-start bg-light rounded p-3 mb-4">
                <p className="mb-2">
                  <strong>Quiz:</strong> {result.quizTitle}
                </p>

                <p className="mb-2">
                  <strong>Score:</strong> {result.score} marks
                </p>

                <p className="mb-2">
                  <strong>Total Marks:</strong> {result.totalMarks}
                </p>

                <p className="mb-0">
                  <strong>Submitted At:</strong>{" "}
                  {result.submittedAt
                    ? new Date(result.submittedAt).toLocaleString()
                    : "Not available"}
                </p>
              </div>

              <div className="d-grid gap-2">
                <Link
                  to="/student/my-learning"
                  className="btn btn-primary"
                >
                  Back to My Learning
                </Link>

                <Link
                  to="/student/quiz-results"
                  className="btn btn-outline-success"
                >
                  View All Quiz Results
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizResult;
