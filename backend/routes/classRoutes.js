// backend/routes/classRoutes.js
import express from "express";
import {
  createClass,
  getAllClasses,
  getClassById,
  updateClass,
  deleteClass,
  addStudentToClass,
  getClassesByGrade,
} from "../controllers/classController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createClass);
router.get("/", protect, getAllClasses);
router.get("/grade/:grade", protect, getClassesByGrade);
router.get("/:id", protect, getClassById);
router.put("/:id", protect, updateClass);
router.delete("/:id", protect, deleteClass);
router.post("/:id/add-student", protect, addStudentToClass);

export default router;