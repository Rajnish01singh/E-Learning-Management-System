
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true,
    trim: true,
  },

  options: {
    type: [String],
    required: true,
    validate: {
      validator: function (options) {
        return options.length >= 2;
      },
      message: "A question must have at least 2 options",
    },
  },

  correctAnswer: {
    type: Number,
    required: true,
    min: 0,
  },

  marks: {
    type: Number,
    required: true,
    default: 1,
    min: 1,
  },
});

const quizSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    questions: [questionSchema],

    totalMarks: {
      type: Number,
      default: 0,
    },

    duration: {
      type: Number,
      default: 30,
      min: 1,
    },

    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Quiz", quizSchema);
