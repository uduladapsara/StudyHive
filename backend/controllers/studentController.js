// backend/controllers/studentController.js
import Student from "../models/Student.js";
import generateStudentId from "../utils/generateStudentId.js";

// @desc    Create student
// @route   POST /api/students
// @access  Private
export const createStudent = async (req, res) => {
  try {
    const {
      fullName,
      dateOfBirth,
      gender,
      school,
      grade,
      address,
      parentName,
      parentContact,
      email,
      joinedDate,
      status,
      userId,
    } = req.body;

    if (!fullName || !grade || !parentName || !parentContact) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const studentId = await generateStudentId();

    const student = await Student.create({
      studentId,
      fullName,
      dateOfBirth,
      gender,
      school,
      grade,
      address,
      parentName,
      parentContact,
      email,
      joinedDate,
      status,
      userId,
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create student",
      error: error.message,
    });
  }
};

// @desc    Get all students
// @route   GET /api/students
// @access  Private
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch students",
      error: error.message,
    });
  }
};

// @desc    Get single student
// @route   GET /api/students/:id
// @access  Private
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch student",
      error: error.message,
    });
  }
};

// @desc    Update student
// @route   PUT /api/students/:id
// @access  Private
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update student",
      error: error.message,
    });
  }
};

// @desc    Delete student
// @route   DELETE /api/students/:id
// @access  Private
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete student",
      error: error.message,
    });
  }
};

// @desc    Search students
// @route   GET /api/students/search/:keyword
// @access  Private
export const searchStudent = async (req, res) => {
  try {
    const keyword = req.params.keyword;

    const students = await Student.find({
      $or: [
        { fullName: { $regex: keyword, $options: "i" } },
        { studentId: { $regex: keyword, $options: "i" } },
        { grade: { $regex: keyword, $options: "i" } },
        { parentContact: { $regex: keyword, $options: "i" } },
      ],
    });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to search student",
      error: error.message,
    });
  }
};