// backend/routes/examRoutes.js
import express from "express";
import {
  createExam,
  getExams,
  getExamById,
  updateExam,
  deleteExam,
  addMarks,
  getExamsByStudent,
} from "../controllers/examController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createExam);
router.get("/", protect, getExams);
router.get("/student/:studentId", protect, getExamsByStudent);
router.get("/:id", protect, getExamById);
router.put("/:id", protect, updateExam);
router.delete("/:id", protect, deleteExam);
router.post("/:id/add-marks", protect, addMarks);

export default router;