// backend/controllers/classController.js
import Class from "../models/Class.js";
import Student from "../models/Student.js";

// @desc    Create class
// @route   POST /api/classes
// @access  Private
export const createClass = async (req, res) => {
  try {
    const {
      className,
      subject,
      grade,
      tutorId,
      classDate,
      startTime,
      endTime,
      mode,
      fee,
      location,
      zoomLink,
      studentList,
    } = req.body;

    if (!className || !subject || !grade || !classDate || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required class fields",
      });
    }

    const newClass = await Class.create({
      className,
      subject,
      grade,
      tutorId,
      classDate,
      startTime,
      endTime,
      mode,
      fee,
      location,
      zoomLink,
      studentList: studentList || [],
    });

    res.status(201).json({
      success: true,
      message: "Class created successfully",
      data: newClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create class",
      error: error.message,
    });
  }
};

// @desc    Get all classes
// @route   GET /api/classes
// @access  Private
export const getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find()
      .populate("studentList", "fullName studentId grade")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: classes.length,
      data: classes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch classes",
      error: error.message,
    });
  }
};

// @desc    Get class by id
// @route   GET /api/classes/:id
// @access  Private
export const getClassById = async (req, res) => {
  try {
    const classData = await Class.findById(req.params.id).populate(
      "studentList",
      "fullName studentId grade"
    );

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    res.status(200).json({
      success: true,
      data: classData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch class",
      error: error.message,
    });
  }
};

// @desc    Update class
// @route   PUT /api/classes/:id
// @access  Private
export const updateClass = async (req, res) => {
  try {
    const updatedClass = await Class.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedClass) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Class updated successfully",
      data: updatedClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update class",
      error: error.message,
    });
  }
};

// @desc    Delete class
// @route   DELETE /api/classes/:id
// @access  Private
export const deleteClass = async (req, res) => {
  try {
    const classData = await Class.findByIdAndDelete(req.params.id);

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Class deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete class",
      error: error.message,
    });
  }
};

// @desc    Add student to class
// @route   POST /api/classes/:id/add-student
// @access  Private
export const addStudentToClass = async (req, res) => {
  try {
    const { studentId } = req.body;

    const classData = await Class.findById(req.params.id);
    if (!classData) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    if (classData.studentList.includes(studentId)) {
      return res.status(400).json({
        success: false,
        message: "Student already assigned to this class",
      });
    }

    classData.studentList.push(studentId);
    await classData.save();

    res.status(200).json({
      success: true,
      message: "Student added to class successfully",
      data: classData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add student to class",
      error: error.message,
    });
  }
};

// @desc    Get classes by grade
// @route   GET /api/classes/grade/:grade
// @access  Private
export const getClassesByGrade = async (req, res) => {
  try {
    const classes = await Class.find({ grade: req.params.grade });

    res.status(200).json({
      success: true,
      count: classes.length,
      data: classes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch classes by grade",
      error: error.message,
    });
  }
};