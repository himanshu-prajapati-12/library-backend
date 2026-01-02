import express from "express";
import auth from "../middleware/authMiddleware.js";
import {
  createReservation,
  getReservations,
} from "../controllers/reservationController.js";

const router = express.Router();

router.post("/", auth, createReservation);
router.get("/", auth, getReservations);

export default router;
