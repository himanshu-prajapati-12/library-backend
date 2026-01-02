import express from "express";
import auth from "../middleware/authMiddleware.js";
import { createMember, getMembers } from "../controllers/memberController.js";

const router = express.Router();

router.post("/", auth, createMember);
router.get("/", auth, getMembers);

export default router;
