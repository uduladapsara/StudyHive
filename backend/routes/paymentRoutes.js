// backend/routes/paymentRoutes.js
import express from "express";
import {
  createPayment,
  getPayments,
  getPaymentById,
  getStudentPayments,
  updatePayment,
  deletePayment,
} from "../controllers/paymentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createPayment);
router.get("/", protect, getPayments);
router.get("/student/:studentId", protect, getStudentPayments);
router.get("/:id", protect, getPaymentById);
router.put("/:id", protect, updatePayment);
router.delete("/:id", protect, deletePayment);

export default router;