
import { useEffect, useState } from "react";
import API from "../../services/api";

function ManageQuizzes() {
  const [courses, setCourses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(30);

  const [questions, setQuestions] = useState([
    {
      questionText: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      marks: 1,
    },
  ]);

  const [editingQuizId, setEditingQuizId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [courseResponse, quizResponse] = await Promise.all([
        API.get("/courses/my"),
        API.get("/quizzes/instructor/my"),
      ]);

      setCourses(courseResponse.data.courses || []);
      setQuizzes(quizResponse.data.quizzes || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load quiz data"
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDuration(30);
    setSelectedCourse("");
    setQuestions([
      {
        questionText: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        marks: 1,
      },
    ]);
    setEditingQuizId(null);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        questionText: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        marks: 1,
      },
    ]);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) {
      alert("At least one question is required");
      return;
    }

    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index, field, value) => {
    const updated = [...questions];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setQuestions(updated);
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    const updated = [...questions];
    const options = [...updated[questionIndex].options];

    options[optionIndex] = value;

    updated[questionIndex] = {
      ...updated[questionIndex],
      options,
    };

    setQuestions(updated);
  };

  const validateForm = () => {
    if (!selectedCourse) {
      setError("Please select a course");
      return false;
    }

    if (!title.trim()) {
      setError("Quiz title is required");
      return false;
    }

    if (!Number.isInteger(Number(duration)) || Number(duration) < 1) {
      setError("Duration must be at least 1 minute");
      return false;
    }

    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];

      if (!question.questionText.trim()) {
        setError(`Please enter Question ${i + 1}`);
        return false;
      }

      if (
        question.options.length < 2 ||
        question.options.some((option) => !option.trim())
      ) {
        setError(`Please complete all options in Question ${i + 1}`);
        return false;
      }

      if (
        !Number.isInteger(Number(question.marks)) ||
        Number(question.marks) < 1
      ) {
        setError(`Marks must be at least 1 in Question ${i + 1}`);
        return false;
      }

      if (
        question.correctAnswer < 0 ||
        question.correctAnswer >= question.options.length
      ) {
        setError(`Select a valid correct answer for Question ${i + 1}`);
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!validateForm()) return;

    try {
      const quizData = {
        title,
        description,
        duration: Number(duration),
        questions: questions.map((question) => ({
          ...question,
          marks: Number(question.marks),
          correctAnswer: Number(question.correctAnswer),
        })),
      };

      if (editingQuizId) {
        await API.put(`/quizzes/${editingQuizId}`, quizData);
        setMessage("Quiz updated successfully");
      } else {
        await API.post(
          `/quizzes/course/${selectedCourse}`,
          quizData
        );
        setMessage("Quiz created successfully");
      }

      resetForm();
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to save quiz"
      );
    }
  };

  const handleEdit = (quiz) => {
    setEditingQuizId(quiz._id);
    setSelectedCourse(quiz.course?._id || "");
    setTitle(quiz.title);
    setDescription(quiz.description || "");
    setDuration(quiz.duration);

    setQuestions(
      quiz.questions.map((question) => ({
        _id: question._id,
        questionText: question.questionText,
        options: [...question.options],
        correctAnswer: question.correctAnswer,
        marks: question.marks,
      }))
    );

    setError("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handlePublish = async (quiz) => {
    try {
      await API.put(`/quizzes/${quiz._id}`, {
        isPublished: !quiz.isPublished,
      });

      setMessage(
        quiz.isPublished
          ? "Quiz unpublished successfully"
          : "Quiz published successfully"
      );

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update quiz"
      );
    }
  };

  const handleDelete = async (quizId) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) {
      return;
    }

    try {
      await API.delete(`/quizzes/${quizId}`);
      setMessage("Quiz deleted successfully");
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete quiz"
      );
    }
  };

  if (loading) {
    return <div className="container mt-5">Loading quizzes...</div>;
  }

  return (
    <div className="container mt-4 mb-5">
      <h2 className="mb-4">Manage Quizzes</h2>

      {message && (
        <div className="alert alert-success">{message}</div>
      )}

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {/* Create / Edit Quiz Form */}
      <div className="card shadow-sm mb-5">
        <div className="card-body p-4">
          <h4 className="mb-4">
            {editingQuizId ? "Edit Quiz" : "Create New Quiz"}
          </h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Select Course</label>

              <select
                className="form-select"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                disabled={!!editingQuizId}
                required
              >
                <option value="">Choose Course</option>

                {courses.map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Quiz Title</label>

              <input
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter quiz title"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>

              <textarea
                className="form-control"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter quiz description"
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Duration (Minutes)
              </label>

              <input
                type="number"
                className="form-control"
                min="1"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
              />
            </div>

            <hr />

            <h5 className="mb-3">Quiz Questions</h5>

            {questions.map((question, qIndex) => (
              <div
                className="card bg-light mb-4"
                key={question._id || qIndex}
              >
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6>Question {qIndex + 1}</h6>

                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => removeQuestion(qIndex)}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Question Text
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      value={question.questionText}
                      onChange={(e) =>
                        updateQuestion(
                          qIndex,
                          "questionText",
                          e.target.value
                        )
                      }
                      placeholder="Enter your question"
                      required
                    />
                  </div>

                  <label className="form-label">
                    Answer Options
                  </label>

                  {question.options.map((option, oIndex) => (
                    <div className="mb-2" key={oIndex}>
                      <input
                        type="text"
                        className="form-control"
                        value={option}
                        onChange={(e) =>
                          updateOption(
                            qIndex,
                            oIndex,
                            e.target.value
                          )
                        }
                        placeholder={`Option ${oIndex + 1}`}
                        required
                      />
                    </div>
                  ))}

                  <div className="mb-3">
                    <label className="form-label">
                      Correct Answer
                    </label>

                    <select
                      className="form-select"
                      value={question.correctAnswer}
                      onChange={(e) =>
                        updateQuestion(
                          qIndex,
                          "correctAnswer",
                          Number(e.target.value)
                        )
                      }
                    >
                      {question.options.map((option, oIndex) => (
                        <option key={oIndex} value={oIndex}>
                          Option {oIndex + 1}
                          {option.trim() ? ` - ${option}` : ""}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">
                      Marks
                    </label>

                    <input
                      type="number"
                      className="form-control"
                      min="1"
                      value={question.marks}
                      onChange={(e) =>
                        updateQuestion(
                          qIndex,
                          "marks",
                          e.target.value
                        )
                      }
                      required
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-outline-primary mb-4"
              onClick={addQuestion}
            >
              + Add Question
            </button>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                {editingQuizId ? "Update Quiz" : "Create Quiz"}
              </button>

              {editingQuizId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetForm}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Existing Quizzes */}
      <h4 className="mb-3">My Quizzes</h4>

      {quizzes.length === 0 ? (
        <div className="alert alert-info">
          No quizzes created yet.
        </div>
      ) : (
        <div className="row">
          {quizzes.map((quiz) => (
            <div className="col-md-6 col-lg-4 mb-4" key={quiz._id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5>{quiz.title}</h5>

                  <p className="text-muted">
                    {quiz.course?.title || "Course unavailable"}
                  </p>

                  <p>{quiz.description}</p>

                  <p>
                    <strong>Questions:</strong>{" "}
                    {quiz.questions.length}
                  </p>

                  <p>
                    <strong>Total Marks:</strong>{" "}
                    {quiz.totalMarks}
                  </p>

                  <p>
                    <strong>Duration:</strong>{" "}
                    {quiz.duration} minutes
                  </p>

                  <span
                    className={`badge ${
                      quiz.isPublished
                        ? "bg-success"
                        : "bg-secondary"
                    }`}
                  >
                    {quiz.isPublished ? "Published" : "Unpublished"}
                  </span>

                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => handleEdit(quiz)}
                    >
                      Edit
                    </button>

                    <button
                      className={`btn btn-sm ${
                        quiz.isPublished
                          ? "btn-secondary"
                          : "btn-success"
                      }`}
                      onClick={() => handlePublish(quiz)}
                    >
                      {quiz.isPublished ? "Unpublish" : "Publish"}
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(quiz._id)}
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
    </div>
  );
}

export default ManageQuizzes;
