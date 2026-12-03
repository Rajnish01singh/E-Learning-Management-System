
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";

function QuizAttempt() {
    const { quizId } = useParams();
    const navigate = useNavigate();

    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                const response = await API.get(
                    `/quizzes/${quizId}/attempt`
                );

                const quizData = response.data.quiz;

                setQuiz(quizData);
                setTimeLeft(quizData.duration * 60);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Failed to load quiz"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchQuiz();
    }, [quizId]);

    const handleSubmit = async () => {
        if (!quiz || submitting) return;
        const confirmed = window.confirm(
            "Are you sure you want to submit your quiz?"
        );
        if (!confirmed) return;
        await submitAnswers();
    };

    const submitAnswers = async () => {
        if (!quiz || submitting) return;

        try {
            setSubmitting(true);
            setError("");

            const formattedAnswers = Object.entries(answers).map(
                ([questionId, selectedOption]) => ({
                    questionId,
                    selectedOption,
                })
            );

            const response = await API.post(
                `/quiz-attempts/${quizId}/submit`,
                {
                    answers: formattedAnswers,
                }
            );

            navigate("/student/quiz-result", {
                state: {
                    result: response.data.result,
                },
            });
        } catch (err) {
            setError(
                err.response?.data?.message || "Quiz submission failed"
            );
            setSubmitting(false);
        }
    };

    useEffect(() => {
        if (!quiz || timeLeft <= 0 || submitting) return;

        const timer = setInterval(() => {
            setTimeLeft((previous) => previous - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [quiz, timeLeft, submitting]);

    useEffect(() => {
        if (quiz && timeLeft === 0 && !submitting) {
            submitAnswers();
        }
    }, [timeLeft, quiz, submitting]);

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(
            remainingSeconds
        ).padStart(2, "0")}`;
    };

    const selectAnswer = (questionId, optionIndex) => {
        setAnswers((previous) => ({
            ...previous,
            [questionId]: optionIndex,
        }));
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                Loading quiz...
            </div>
        );
    }

    if (error && !quiz) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">{error}</div>
                <button
                    className="btn btn-secondary"
                    onClick={() => navigate(-1)}
                >
                    Go Back
                </button>
            </div>
        );
    }

    if (!quiz) return null;

    const question = quiz.questions[currentQuestion];

    const answeredCount = Object.keys(answers).length;
    const totalQuestions = quiz.questions.length;

    return (
        <div className="container mt-4 mb-5">
            {/* Header */}
            <div className="card shadow-sm mb-4">
                <div className="card-body d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <div>
                        <h3>{quiz.title}</h3>
                        <p className="text-muted mb-0">
                            Total Marks: {quiz.totalMarks}
                        </p>
                    </div>

                    <div className="text-center">
                        <h5 className="text-muted mb-1">Time Remaining</h5>
                        <h3
                            className={
                                timeLeft <= 60 ? "text-danger" : "text-primary"
                            }
                        >
                            {formatTime(timeLeft)}
                        </h3>
                    </div>
                </div>
            </div>

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {/* Progress */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <div className="d-flex justify-content-between mb-2">
                        <span>Question {currentQuestion + 1} of {totalQuestions}</span>
                        <span>Answered: {answeredCount}/{totalQuestions}</span>
                    </div>

                    <div className="progress">
                        <div
                            className="progress-bar"
                            style={{
                                width: `${(answeredCount / totalQuestions) * 100
                                    }%`,
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Question */}
            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <h5 className="mb-4">
                        Q{currentQuestion + 1}. {question.questionText}
                    </h5>

                    {question.options.map((option, index) => (
                        <button
                            type="button"
                            key={index}
                            disabled={submitting}
                            className={`btn w-100 text-start mb-3 ${answers[question._id] === index
                                    ? "btn-primary"
                                    : "btn-outline-secondary"
                                }`}
                            onClick={() =>
                                selectAnswer(question._id, index)
                            }
                        >
                            <strong>{String.fromCharCode(65 + index)}.</strong>{" "}
                            {option}
                        </button>
                    ))}

                    <div className="d-flex justify-content-between mt-4">
                        <button
                            className="btn btn-secondary"
                            disabled={currentQuestion === 0 || submitting}
                            onClick={() =>
                                setCurrentQuestion((previous) => previous - 1)
                            }
                        >
                            Previous
                        </button>

                        {currentQuestion < totalQuestions - 1 ? (
                            <button
                                className="btn btn-primary"
                                disabled={submitting}
                                onClick={() =>
                                    setCurrentQuestion((previous) => previous + 1)
                                }
                            >
                                Next
                            </button>
                        ) : (
                            <button
                                className="btn btn-success"
                                disabled={submitting}
                                onClick={handleSubmit}
                            >
                                {submitting ? "Submitting..." : "Submit Quiz"}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Question Navigation */}
            <div className="card shadow-sm mt-4">
                <div className="card-body">
                    <h6 className="mb-3">Question Navigation</h6>

                    <div className="d-flex flex-wrap gap-2">
                        {quiz.questions.map((item, index) => (
                            <button
                                key={item._id}
                                className={`btn btn-sm ${currentQuestion === index
                                        ? "btn-primary"
                                        : answers[item._id] !== undefined
                                            ? "btn-success"
                                            : "btn-outline-secondary"
                                    }`}
                                disabled={submitting}
                                onClick={() => setCurrentQuestion(index)}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuizAttempt;
