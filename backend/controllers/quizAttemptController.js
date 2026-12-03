
const Quiz = require("../models/Quiz");
const QuizAttempt = require("../models/QuizAttempt");
const Enrollment = require("../models/Enrollment");

// Submit Quiz and Calculate Result
const submitQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { answers } = req.body;

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: "Answers must be an array",
      });
    }

    const quiz = await Quiz.findById(quizId);

    if (!quiz || !quiz.isPublished) {
      return res.status(404).json({
        success: false,
        message: "Published quiz not found",
      });
    }

    // Check student enrollment
    const enrollment = await Enrollment.findOne({
      student: req.user.id,
      course: quiz.course,
    });

    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: "You must enroll in this course first",
      });
    }

    if (quiz.questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "This quiz has no questions",
      });
    }

    // Validate answers
    const questionIds = new Set(
      quiz.questions.map((question) => question._id.toString())
    );

    const submittedIds = new Set();

    for (const answer of answers) {
      const questionId = String(answer.questionId);

      if (!questionIds.has(questionId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid question submitted",
        });
      }

      if (submittedIds.has(questionId)) {
        return res.status(400).json({
          success: false,
          message: "Duplicate question answer submitted",
        });
      }

      submittedIds.add(questionId);

      const question = quiz.questions.id(questionId);
      const selectedOption = answer.selectedOption;

      if (
        !Number.isInteger(selectedOption) ||
        selectedOption < 0 ||
        selectedOption >= question.options.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid answer option selected",
        });
      }
    }

    // Calculate score
    let score = 0;

    quiz.questions.forEach((question) => {
      const submittedAnswer = answers.find(
        (answer) =>
          answer.questionId.toString() === question._id.toString()
      );

      if (
        submittedAnswer &&
        submittedAnswer.selectedOption === question.correctAnswer
      ) {
        score += question.marks;
      }
    });

    const totalMarks = quiz.questions.reduce(
      (total, question) => total + question.marks,
      0
    );

    const percentage =
      totalMarks > 0
        ? Number(((score / totalMarks) * 100).toFixed(2))
        : 0;

    // Save attempt
    const attempt = await QuizAttempt.create({
      student: req.user.id,
      quiz: quiz._id,
      course: quiz.course,
      answers,
      score,
      totalMarks,
      percentage,
    });

    res.status(201).json({
      success: true,
      message: "Quiz submitted successfully",
      result: {
        attemptId: attempt._id,
        quizTitle: quiz.title,
        score,
        totalMarks,
        percentage,
        submittedAt: attempt.submittedAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Student's Quiz Results
const getMyQuizResults = async (req, res) => {
  try {
    const attempts = await QuizAttempt.find({
      student: req.user.id,
    })
      .populate("quiz", "title duration")
      .populate("course", "title")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: attempts.length,
      attempts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  submitQuiz,
  getMyQuizResults,
};
