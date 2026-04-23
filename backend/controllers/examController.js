// backend/controllers/examController.js
import Exam from "../models/Exam.js";
import Class from "../models/Class.js";
import Student from "../models/Student.js";

// @desc    Create exam
// @route   POST /api/exams
// @access  Private
export const createExam = async (req, res) => {
  try {
    const { examTitle, classId, date, totalMarks, studentMarks, comments } = req.body;

    if (!examTitle || !classId || !date || !totalMarks) {
      return res.status(400).json({
        success: false,
        message: "Please provide examTitle, classId, date and totalMarks",
      });
    }

    const classData = await Class.findById(classId);
    if (!classData) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    const exam = await Exam.create({
      examTitle,
      classId,
      date,
      totalMarks,
      studentMarks: studentMarks || [],
      comments,
    });

    res.status(201).json({
      success: true,
      message: "Exam created successfully",
      data: exam,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create exam",
      error: error.message,
    });
  }
};

// @desc    Get all exams
// @route   GET /api/exams
// @access  Private
export const getExams = async (req, res) => {
  try {
    const exams = await Exam.find()
      .populate("classId", "className subject grade")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: exams.length,
      data: exams,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch exams",
      error: error.message,
    });
  }
};

// @desc    Get exam by id
// @route   GET /api/exams/:id
// @access  Private
export const getExamById = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id).populate(
      "classId",
      "className subject grade"
    );

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    res.status(200).json({
      success: true,
      data: exam,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch exam",
      error: error.message,
    });
  }
};

// @desc    Update exam
// @route   PUT /api/exams/:id
// @access  Private
export const updateExam = async (req, res) => {
  try {
    const updatedExam = await Exam.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedExam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Exam updated successfully",
      data: updatedExam,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update exam",
      error: error.message,
    });
  }
};

// @desc    Delete exam
// @route   DELETE /api/exams/:id
// @access  Private
export const deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id);

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Exam deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete exam",
      error: error.message,
    });
  }
};

// @desc    Add marks to exam
// @route   POST /api/exams/:id/add-marks
// @access  Private
export const addMarks = async (req, res) => {
  try {
    const { studentId, marks, grade, feedback } = req.body;

    if (!studentId || marks === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide studentId and marks",
      });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const exam = await Exam.findById(req.params.id);
    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    const existingStudentMark = exam.studentMarks.find(
      (item) => item.studentId.toString() === studentId
    );

    if (existingStudentMark) {
      existingStudentMark.marks = marks;
      existingStudentMark.grade = grade;
      existingStudentMark.feedback = feedback;
    } else {
      exam.studentMarks.push({
        studentId,
        marks,
        grade,
        feedback,
      });
    }

    await exam.save();

    res.status(200).json({
      success: true,
      message: "Marks added/updated successfully",
      data: exam,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add marks",
      error: error.message,
    });
  }
};

// @desc    Get exams by student
// @route   GET /api/exams/student/:studentId
// @access  Private
export const getExamsByStudent = async (req, res) => {
  try {
    const exams = await Exam.find({
      "studentMarks.studentId": req.params.studentId,
    }).populate("classId", "className subject grade");

    const filtered = exams.map((exam) => {
      const studentResult = exam.studentMarks.find(
        (item) => item.studentId.toString() === req.params.studentId
      );

      return {
        _id: exam._id,
        examTitle: exam.examTitle,
        classId: exam.classId,
        date: exam.date,
        totalMarks: exam.totalMarks,
        studentResult,
        comments: exam.comments,
      };
    });

    res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch student exam results",
      error: error.message,
    });
  }
};