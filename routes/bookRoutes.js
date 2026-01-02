import express from "express";
import auth from "../middleware/authMiddleware.js";
import { createBook, getBooks, deleteBook } from "../controllers/bookController.js";

const router = express.Router();

router.post("/", auth, createBook);
router.get("/", auth, getBooks);
router.delete("/:id", auth, deleteBook);

export default router;
