// backend/routes/attendanceRoutes.js
import express from "express";
import {
  markAttendance,
  getAttendance,
  getStudentAttendance,
  getClassAttendance,
  updateAttendance,
  deleteAttendance,
} from "../controllers/attendanceController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, markAttendance);
router.get("/", protect, getAttendance);
router.get("/student/:studentId", protect, getStudentAttendance);
router.get("/class/:classId", protect, getClassAttendance);
router.put("/:id", protect, updateAttendance);
router.delete("/:id", protect, deleteAttendance);

export default router;