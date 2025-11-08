// routes/attendanceRoutes.js
import express from "express";
import { markAttendance, getAttendance, getSummary } from "../controllers/attendanceController.js";

const router = express.Router();

router.post("/", markAttendance);
router.get("/", getAttendance);
router.get("/summary", getSummary);

export default router;
