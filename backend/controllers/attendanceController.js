// backend/controllers/attendanceController.js
import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";
import Class from "../models/Class.js";

// @desc    Mark attendance
// @route   POST /api/attendance
// @access  Private
export const markAttendance = async (req, res) => {
  try {
    const { classId, studentId, date, status, remarks } = req.body;

    if (!classId || !studentId || !date || !status) {
      return res.status(400).json({
        success: false,
        message: "Please provide classId, studentId, date and status",
      });
    }

    const student = await Student.findById(studentId);
    const classData = await Class.findById(classId);

    if (!student || !classData) {
      return res.status(404).json({
        success: false,
        message: "Student or class not found",
      });
    }

    const existingAttendance = await Attendance.findOne({
      classId,
      studentId,
      date,
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: "Attendance already marked for this student on this date",
      });
    }

    const attendance = await Attendance.create({
      classId,
      studentId,
      date,
      status,
      remarks,
    });

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to mark attendance",
      error: error.message,
    });
  }
};

// @desc    Get all attendance
// @route   GET /api/attendance
// @access  Private
export const getAttendance = async (req, res) => {
  try {
    const records = await Attendance.find()
      .populate("studentId", "fullName studentId")
      .populate("classId", "className subject grade")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch attendance records",
      error: error.message,
    });
  }
};

// @desc    Get attendance by student
// @route   GET /api/attendance/student/:studentId
// @access  Private
export const getStudentAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ studentId: req.params.studentId })
      .populate("classId", "className subject grade")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch student attendance",
      error: error.message,
    });
  }
};

// @desc    Get attendance by class
// @route   GET /api/attendance/class/:classId
// @access  Private
export const getClassAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ classId: req.params.classId })
      .populate("studentId", "fullName studentId")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch class attendance",
      error: error.message,
    });
  }
};

// @desc    Update attendance
// @route   PUT /api/attendance/:id
// @access  Private
export const updateAttendance = async (req, res) => {
  try {
    const updatedAttendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedAttendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendance updated successfully",
      data: updatedAttendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update attendance",
      error: error.message,
    });
  }
};

// @desc    Delete attendance
// @route   DELETE /api/attendance/:id
// @access  Private
export const deleteAttendance = async (req, res) => {
  try {
    const deletedAttendance = await Attendance.findByIdAndDelete(req.params.id);

    if (!deletedAttendance) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendance deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete attendance",
      error: error.message,
    });
  }
};