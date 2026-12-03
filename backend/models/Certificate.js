
const mongoose = require("mongoose");
const crypto = require("crypto");

const certificateSchema = new mongoose.Schema(
    {
        certificateId: {
            type: String,
            unique: true,
            required: true,
            default: () => `LMS-${crypto.randomUUID().toUpperCase()}`,
        },

        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
            required: true,
        },

        studentName: {
            type: String,
            required: true,
            trim: true,
        },

        courseName: {
            type: String,
            required: true,
            trim: true,
        },

        completionDate: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

// A student can receive only one certificate per course.
certificateSchema.index(
    { student: 1, course: 1 },
    { unique: true }
);

module.exports = mongoose.model("Certificate", certificateSchema);
