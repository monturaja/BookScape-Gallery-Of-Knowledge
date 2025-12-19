import express from "express";
import { addBook, deleteBook, getAllBook } from "../controllers/bookController.js";



const router = express.Router();

router.post("/", addBook);
router.get("/get", getAllBook);
router.delete("/delete/:id", deleteBook);

export default router;
