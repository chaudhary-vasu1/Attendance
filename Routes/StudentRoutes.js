// routes/studentRoutes.js
import express from "express";
import { addStudent, getAllStudents, deleteStudent } from "../controllers/studentController.js";

const router = express.Router();

router.post("/", addStudent);
router.get("/", getAllStudents);
router.delete("/:id", deleteStudent);

export default router;
