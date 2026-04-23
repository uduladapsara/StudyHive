// backend/models/Exam.js
import mongoose from "mongoose";

const studentMarkSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    marks: {
      type: Number,
      required: true,
    },
    grade: {
      type: String,
      trim: true,
      default: "",
    },
    feedback: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false }
);

const examSchema = new mongoose.Schema(
  {
    examTitle: {
      type: String,
      required: [true, "Exam title is required"],
      trim: true,
    },
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    totalMarks: {
      type: Number,
      required: true,
    },
    studentMarks: [studentMarkSchema],
    comments: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Exam = mongoose.model("Exam", examSchema);

export default Exam;