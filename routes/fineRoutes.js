import express from "express";
import auth from "../middleware/authMiddleware.js";
import {
  createFine,
  getFines,
  payFine,
} from "../controllers/fineController.js";

const router = express.Router();

router.post("/", auth, createFine);
router.get("/", auth, getFines);
router.put("/:id/pay", auth, payFine);

// 🔴 YE LINE NAHI HOGI TO ERROR AAYEGA
export default router;
