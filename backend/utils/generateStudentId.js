// backend/utils/generateStudentId.js
import Student from "../models/Student.js";

const generateStudentId = async () => {
  const studentCount = await Student.countDocuments();
  return `STU${String(studentCount + 1).padStart(3, "0")}`;
};

export default generateStudentId;